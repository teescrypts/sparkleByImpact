"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Grid,
  Paper,
  Container,
} from "@mui/material";
import { AddOnCard } from "./add-0n-card";
import { AddonType } from "@/app/types";
import EmptyState from "@/app/components/empty-state";
import { useRouter } from "nextjs-toploader/app";
import { AddAddOnModal } from "./add-add-on-modal";
import { EditAddOn } from "./edit-add-on-modal";
import { AddOnActiveUpdate, deleteAddOn } from "@/app/actions";
import notify from "@/app/utils/toast";

export function AddOnsPage({
  addOns,
  category,
}: {
  addOns: AddonType[];
  category: "residential" | "commercial";
}) {
  const [selectedAddOn, setSelectedAddOn] = useState<AddonType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMesage] = useState("");

  const router = useRouter();

  const handleAddAddOn = () => {
    setSelectedAddOn(null);
    setIsModalOpen(true);
  };

  const handleEditAddOn = (addon: AddonType) => {
    setSelectedAddOn(addon);
    setIsModalOpen(true);
  };

  const handleDeleteAddOn = (id: string) => {
    deleteAddOn(id).then((result) => {
      if (result) {
        if (result.error) {
          setMesage(result.error);
        }

        if (result.message) notify(result.message);
      }
    });
  };

  const handleAddOnActive = (id: string, active: boolean) => {
    AddOnActiveUpdate(id, active).then((result) => {
      if (result) {
        if (result.error) {
          setMesage(result.error);
        }

        if (result.message) notify(result.message);
      }
    });
  };

  return (
    <Container maxWidth="xl" sx={{ my: 5 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4">Add-Ons</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Manage additional services and pricing
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={handleAddAddOn}
          startIcon={<Plus size={18} />}
        >
          Add Add-On
        </Button>
      </Box>

      {/* Tabs */}
      <Paper elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={category}
          onChange={(_, newValue) =>
            router.push(`/admin/add-ons?category=${newValue}`)
          }
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab label="Residential" value="residential" />
          <Tab label="Commercial" value="commercial" />
        </Tabs>
      </Paper>

      {/* Residential Tab Content */}

      <Box>
        {message && (
          <Typography variant="subtitle2" color="error" textAlign={"center"}>
            {message}
          </Typography>
        )}
        <Grid container spacing={3}>
          {addOns.length > 0 ? (
            addOns.map((addon) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={addon._id}>
                <AddOnCard
                  addOn={addon}
                  onEdit={() => handleEditAddOn(addon)}
                  onDelete={() => handleDeleteAddOn(addon._id)}
                  onActiveUpdate={() =>
                    handleAddOnActive(addon._id, !addon.active)
                  }
                />
              </Grid>
            ))
          ) : (
            <EmptyState title={"No Add on found"} />
          )}
        </Grid>
      </Box>

      {/* Modal */}
      <AddAddOnModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={category}
      />

      {selectedAddOn && (
        <EditAddOn
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          addOn={selectedAddOn}
          category={category}
        />
      )}
    </Container>
  );
}
