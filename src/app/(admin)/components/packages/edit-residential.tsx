"use client";

import { useState, useEffect, useActionState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  Box,
  Grid,
  Divider,
  Paper,
} from "@mui/material";
import { SubmitButton } from "@/app/components/submit-buttton";
import ServiceManager from "./services/service-manager";
import { ActionStateType, ResidentialPackageType } from "@/app/types";
import { v4 as uuid } from "uuid";
import { editResidntialPkg } from "@/app/actions";
import notify from "@/app/utils/toast";

export interface ServiceTypeWithTempId {
  _id?: string;
  tempId: string;
  name: string;
}

export interface ResidentialPricingTierType {
  _id: string;
  size: string; // "small" | "medium" | "large" | "extra-large" if you want stricter typing
  basePrice: number;
  baseTime: number;
  bedroomPrice: number;
  bedroomTime: number;
  bathroomPrice: number;
  bathroomTime: number;
}

export interface CurrentResidentialPackageType {
  _id: string;
  name: string;
  description: string;
  category: "residential";
  services: ServiceTypeWithTempId[];
  pricingTiers: ResidentialPricingTierType[];
  admin: string; // ObjectId as string
  active: boolean;
  __v: number;
  createdAt: string; // could also be `Date` if you parse it
  updatedAt: string; // same here
}

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: ResidentialPackageType;
}

const initialState: ActionStateType = null;

export function EditResidential({ isOpen, onClose, pkg }: PackageModalProps) {
  const [currentPkg, setCurrentPkg] = useState<
    CurrentResidentialPackageType | undefined
  >();

  useEffect(() => {
    const newService = pkg.services.map((service) => {
      return {
        ...service,
        tempId: service._id || uuid(),
      };
    });

    const newPkg = { ...pkg, services: newService };
    setCurrentPkg(newPkg);
  }, [pkg]);

  const handleAddService = (name: string) => {
    setCurrentPkg((prev) => {
      if (prev) {
        const updatedServices = [...prev.services, { name, tempId: uuid() }];
        const newPkg = { ...prev, services: updatedServices };
        return newPkg;
      }
    });
  };

  const handleDeleteService = (tempId: string) => {
    setCurrentPkg((prev) => {
      if (prev) {
        const updatedServices = prev.services.filter(
          (service) => service.tempId !== tempId
        );

        const newPkg = { ...prev, services: updatedServices };

        return newPkg;
      }
    });
  };

  const handleEditService = (tempId: string, newName: string) => {
    setCurrentPkg((prev) => {
      if (prev) {
        const newService = prev.services.map((service) => {
          if (service.tempId === tempId) {
            return { ...service, name: newName };
          } else {
            return service;
          }
        });

        const newPkg = { ...prev, services: newService };
        return newPkg;
      }
    });
  };

  const handleEditPricing = (id: string, name: string, value: string) => {
    setCurrentPkg((prev) => {
      if (prev) {
        const updatedPricingTier = prev.pricingTiers.map((prc) => {
          if (prc._id === id) {
            return { ...prc, [name]: value };
          } else {
            return prc;
          }
        });

        const newPkg = { ...prev, pricingTiers: updatedPricingTier };
        return newPkg;
      }
    });
  };

  const editResidntialPkgWithService = editResidntialPkg.bind(
    null,
    currentPkg ? currentPkg.services : [],
    currentPkg ? currentPkg.pricingTiers : []
  );

  const [state, formAction] = useActionState(
    editResidntialPkgWithService,
    initialState
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state) {
      if (state.message) {
        notify(state.message);
        onClose();
      }

      if (state.error) {
        setMessage(state.error);
      }
    }
  }, [state, onClose]);

  if (!currentPkg)
    return (
      <Typography variant="body1" textAlign={"center"}>
        Loading...
      </Typography>
    );

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="lg">
      <form action={formAction}>
        <DialogTitle>Edit {currentPkg.name} package</DialogTitle>
        <DialogContent dividers sx={{ maxHeight: "80vh" }}>
          <Box display="flex" flexDirection="column" gap={4}>
            {/* Basic Info */}
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Package Name"
                  name="name"
                  placeholder="e.g., Standard Cleaning"
                  defaultValue={currentPkg.name}
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Description (Optional)"
              name="description"
              defaultValue={currentPkg.description}
              multiline
              minRows={3}
              placeholder="Brief description of this package"
            />

            <input
              name="active"
              defaultValue={currentPkg.active ? "true" : "false"}
              hidden
            />
            <input name="id" defaultValue={currentPkg._id} hidden />

            {/* Services Selection */}
            <Box>
              <Typography variant="subtitle1" fontWeight={500} gutterBottom>
                Manage Included Services
              </Typography>

              <Paper
                variant="outlined"
                sx={{
                  maxHeight: 400,
                  overflowY: "auto",
                  display: "grid",
                  gap: 1.5,
                }}
              >
                <ServiceManager
                  services={currentPkg.services}
                  onAdd={handleAddService}
                  onEdit={handleEditService}
                  onDelete={handleDeleteService}
                />
              </Paper>
            </Box>

            {/* Pricing Tiers */}
            <Box>
              <Typography variant="subtitle1" fontWeight={500} gutterBottom>
                Pricing & Time Tiers
              </Typography>

              <Box display="flex" flexDirection="column" gap={2}>
                {currentPkg.pricingTiers.map((cat) => {
                  return (
                    <Paper
                      key={cat._id}
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                      }}
                    >
                      <Typography fontWeight={600}>{cat.size}</Typography>

                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="Base Price ($)"
                            type="number"
                            fullWidth
                            name="basePrice"
                            value={cat.basePrice}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "basePrice",
                                e.target.value
                              )
                            }
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="Base Time (min)"
                            type="number"
                            value={cat.baseTime}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "baseTime",
                                e.target.value
                              )
                            }
                            fullWidth
                            name="baseTime"
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="+Price/Bedroom ($)"
                            value={cat.bedroomPrice}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "bedroomPrice",
                                e.target.value
                              )
                            }
                            type="number"
                            fullWidth
                            name="bedroomPrice"
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="+Time/Bedroom (min)"
                            value={cat.bedroomTime}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "bedroomTime",
                                e.target.value
                              )
                            }
                            type="number"
                            fullWidth
                            name="bedroomTime"
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="+Price/Bathroom ($)"
                            value={cat.bathroomPrice}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "bathroomPrice",
                                e.target.value
                              )
                            }
                            type="number"
                            fullWidth
                            name="bathroomPrice"
                          />
                        </Grid>
                        <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                          <TextField
                            label="+Time/Bathroom (min)"
                            value={cat.bathroomTime}
                            onChange={(e) =>
                              handleEditPricing(
                                cat._id,
                                "bathroomTime",
                                e.target.value
                              )
                            }
                            type="number"
                            fullWidth
                            name="bathroomTime"
                          />
                        </Grid>
                      </Grid>
                    </Paper>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </DialogContent>
        {message && (
          <Typography variant="subtitle2" textAlign={"center"} color="error">
            {message}
          </Typography>
        )}
        <Divider />

        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <SubmitButton title={"Save Edit"} isFullWidth={false} />
        </DialogActions>
      </form>
    </Dialog>
  );
}
