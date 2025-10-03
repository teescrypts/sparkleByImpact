"use client";

import { useCallback, useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  Paper,
  Container,
} from "@mui/material";
import { PackageCard } from "./package-card";
import {
  CommercialPackageType,
  PackageResponse,
  ResidentialPackageType,
} from "@/app/types";
import { useRouter } from "nextjs-toploader/app";
import { EditResidential } from "./edit-residential";
import { EditCommercial } from "./edit-commercial";
import { updateCommercialActive, updateReidentialActive } from "@/app/actions";
import notify from "@/app/utils/toast";

export function PackagesPage({ packages }: { packages: PackageResponse }) {
  // const [packages, setPackages] = useState<CleaningPackage[]>(mockPackages);
  const [selectedPackage, setSelectedPackage] = useState<
    ResidentialPackageType | CommercialPackageType | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  // const [activeCategory, setActiveCategory] = useState<
  //   "residential" | "commercial"
  // >(packages.type);

  const handleEditPackage = (
    pkg: ResidentialPackageType | CommercialPackageType
  ) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  const handleClosse = useCallback(() => {
    setSelectedPackage(null);
    setIsModalOpen(false);
  }, []);

  const handlePausePkg = (id: string, active: boolean) => {
    if (packages.type === "residential") {
      updateReidentialActive(id, active).then((result) => {
        if (result.message) {
          notify(result.message);
        }

        if (result.error) {
          setMessage(result.error);
        }
      });
    } else {
      updateCommercialActive(id, active).then((result) => {
        if (result.message) {
          notify(result.message);
        }

        if (result.error) {
          setMessage(result.error);
        }
      });
    }
  };

  const router = useRouter();

  return (
    <Container maxWidth="xl" sx={{ my: 5 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4">Service Packages</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Manage your cleaning service packages and pricing
          </Typography>
        </Box>
      </Box>

      {/* Tabs */}
      <Paper
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}
      >
        <Tabs
          value={packages.type}
          onChange={(_, value) => router.push(`/admin/packages?type=${value}`)}
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="Residential" value="residential" />
          <Tab label="Commercial" value="commercial" />
        </Tabs>
      </Paper>

      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}

      {/* Packages Grid */}
      {packages.type === "residential" && (
        <Box>
          <Grid container spacing={3}>
            {packages.packages.map((pkg) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={pkg._id}>
                <PackageCard
                  package={pkg}
                  category={packages.type}
                  onEdit={() =>
                    handleEditPackage(pkg as ResidentialPackageType)
                  }
                  onPause={() => handlePausePkg(pkg._id, !pkg.active)}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {packages.type === "commercial" && (
        <Box>
          <Grid container spacing={3}>
            {packages.packages.map((pkg) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={pkg._id}>
                <PackageCard
                  onEdit={() => handleEditPackage(pkg as CommercialPackageType)}
                  onPause={() => handlePausePkg(pkg._id, !pkg.active)}
                  package={pkg}
                  category={packages.type}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Modal */}
      {selectedPackage && selectedPackage.category === "residential" && (
        <EditResidential
          isOpen={isModalOpen}
          onClose={handleClosse}
          pkg={selectedPackage}
        />
      )}

      {selectedPackage && selectedPackage.category === "commercial" && (
        <EditCommercial
          isOpen={isModalOpen}
          onClose={handleClosse}
          pkg={selectedPackage}
        />
      )}
    </Container>
  );
}
