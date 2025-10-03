"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Box,
  Grid,
  Divider,
  Paper,
  Stack,
} from "@mui/material";
import {
  CleaningPackage,
  CleaningService,
  PricingTier,
  mockServices,
} from "./data";
import { Settings } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

interface PackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  package?: CleaningPackage | null;
  category: "residential" | "commercial";
  onSave: (packageData: CleaningPackage) => void;
}

// Fixed size categories
const SIZE_CATEGORIES = [
  { label: "Small (<1000 sq ft)", key: "small" },
  { label: "Medium (1000 - 2000 sq ft)", key: "medium" },
  { label: "Large (2000 - 3000 sq ft)", key: "large" },
  { label: "Extra Large (>3000 sq ft)", key: "xlarge" },
];

const EMPTY_TIER = {
  basePrice: 0,
  baseTime: 0,
  bedroomPrice: 0,
  bedroomTime: 0,
  bathroomPrice: 0,
  bathroomTime: 0,
};

export function PackageModal({
  isOpen,
  onClose,
  package: pkg,
  category,
  onSave,
}: PackageModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    services: [] as CleaningService[],
    pricingTiers: SIZE_CATEGORIES.map((c) => ({ size: c.key, ...EMPTY_TIER })),
  });

  useEffect(() => {
    if (pkg) {
      // Ensure all categories exist
      const normalizedTiers = SIZE_CATEGORIES.map((c) => {
        const existing = pkg.pricingTiers.find((t) => t.size === c.key);
        return (
          existing || {
            size: c.key,
            basePrice: 0,
            baseTime: 0,
            bedroomPrice: 0,
            bedroomTime: 0,
            bathroomPrice: 0,
            bathroomTime: 0,
          }
        );
      });

      setFormData({
        name: pkg.name,
        description: pkg.description || "",
        services: pkg.services,
        pricingTiers: normalizedTiers,
      });
    } else {
      // Initialize with empty values for all categories
      setFormData({
        name: "",
        description: "",
        services: [],
        pricingTiers: SIZE_CATEGORIES.map((c) => ({
          size: c.key,
          basePrice: 0,
          baseTime: 0,
          bedroomPrice: 0,
          bedroomTime: 0,
          bathroomPrice: 0,
          bathroomTime: 0,
        })),
      });
    }
  }, [pkg, isOpen]);

  const handleServiceToggle = (service: CleaningService, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, service]
        : prev.services.filter((s) => s.id !== service.id),
    }));
  };

  const handleTierChange = (
    index: number,
    field: keyof PricingTier,
    value: number
  ) => {
    const newTiers = [...formData.pricingTiers];
    newTiers[index] = { ...newTiers[index], [field]: value };
    setFormData({ ...formData, pricingTiers: newTiers });
  };

  const handleSave = () => {
    const packageData: CleaningPackage = {
      id: pkg?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      category,
      services: formData.services,
      pricingTiers: formData.pricingTiers,
    };
    onSave(packageData);
  };

  const router = useRouter();

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>{pkg ? "Edit Package" : "Create New Package"}</DialogTitle>
      <DialogContent dividers sx={{ maxHeight: "80vh" }}>
        <Box display="flex" flexDirection="column" gap={4}>
          {/* Basic Info */}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Package Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Standard Cleaning"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: "action.hover",
                  px: 2,
                  // py: 1,
                  borderRadius: 1,
                  fontSize: "0.875rem",
                }}
              >
                <Typography variant="subtitle2" gutterBottom>
                  Category
                </Typography>
                {category} package
              </Box>
            </Grid>
          </Grid>

          <TextField
            fullWidth
            label="Description (Optional)"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            multiline
            minRows={3}
            placeholder="Brief description of this package"
          />

          {/* Services Selection */}
          <Box>
            <Stack direction={"row"} justifyContent={"space-between"}>
              <Typography variant="subtitle1" fontWeight={500} gutterBottom>
                Included Services
              </Typography>

              <Button
                onClick={() => router.push("/admin/packages/services")}
                size="small"
                startIcon={<Settings size={"18px"} />}
              >
                Manage services
              </Button>
            </Stack>

            <Paper
              variant="outlined"
              sx={{
                p: 2,
                maxHeight: 200,
                overflowY: "auto",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
              }}
            >
              {mockServices.map((service) => {
                const isSelected = formData.services.some(
                  (s) => s.id === service.id
                );
                return (
                  <FormControlLabel
                    key={service.id}
                    control={
                      <Checkbox
                        checked={isSelected}
                        onChange={(e) =>
                          handleServiceToggle(service, e.target.checked)
                        }
                      />
                    }
                    label={service.name}
                  />
                );
              })}
            </Paper>
          </Box>

          {/* Pricing Tiers */}
          <Box>
            <Typography variant="subtitle1" fontWeight={500} gutterBottom>
              Pricing & Time Tiers
            </Typography>

            <Box display="flex" flexDirection="column" gap={2}>
              {SIZE_CATEGORIES.map((cat, index) => {
                const tier = formData.pricingTiers[index];
                return (
                  <Paper
                    key={cat.key}
                    variant="outlined"
                    sx={{
                      p: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <Typography fontWeight={600}>{cat.label}</Typography>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="Base Price ($)"
                          type="number"
                          fullWidth
                          value={tier.basePrice}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "basePrice",
                              Number(e.target.value)
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="Base Time (min)"
                          type="number"
                          fullWidth
                          value={tier.baseTime}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "baseTime",
                              Number(e.target.value)
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="+Price/Bedroom ($)"
                          type="number"
                          fullWidth
                          value={tier.bedroomPrice}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "bedroomPrice",
                              Number(e.target.value)
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="+Time/Bedroom (min)"
                          type="number"
                          fullWidth
                          value={tier.bedroomTime}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "bedroomTime",
                              Number(e.target.value)
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="+Price/Bathroom ($)"
                          type="number"
                          fullWidth
                          value={tier.bathroomPrice}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "bathroomPrice",
                              Number(e.target.value)
                            )
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, md: 2, sm: 6 }}>
                        <TextField
                          label="+Time/Bathroom (min)"
                          type="number"
                          fullWidth
                          value={tier.bathroomTime}
                          onChange={(e) =>
                            handleTierChange(
                              index,
                              "bathroomTime",
                              Number(e.target.value)
                            )
                          }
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

      <Divider />
      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!formData.name || formData.services.length === 0}
        >
          {pkg ? "Update Package" : "Create Package"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
