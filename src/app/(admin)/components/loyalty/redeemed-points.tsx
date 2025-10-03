"use client";

import { updateRedemption } from "@/app/actions";
import notify from "@/app/utils/toast";
import {
  Box,
  Tabs,
  Tab,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
} from "@mui/material";
import { useRouter } from "nextjs-toploader/app";
import { useState } from "react";

export interface RedemptionType {
  id: string;
  customer: string;
  reward: string;
  pointsUsed: number;
  status: string;
  createdAt: string;
}

export default function RewardRedemptionPage({
  redemptions,
  currentTab,
}: {
  redemptions: RedemptionType[];
  currentTab: "pending" | "approved" | "rejected";
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleUpdateStatus = (id: string, status: "approved" | "rejected") => {
    setLoading(true);
    updateRedemption(id, status).then((res) => {
      if (res) {
        if (res.error) {
          setMessage(res.error);
          setLoading(false);
        }

        if (res.message) {
          notify(res.message);
          setLoading(false);
        }
      }
    });
  };

  return (
    <Box sx={{ p: { xs: 2, md: 6 } }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Reward Redemptions
      </Typography>

      {/* Tabs */}
      <Tabs
        value={currentTab}
        onChange={(e, newValue) =>
          router.push(`/admin/loyalty/redeemed-points?status=${newValue}`)
        }
        sx={{ mb: 4 }}
      >
        <Tab value="pending" label="Pending" />
        <Tab value="approved" label="Approved" />
        <Tab value="rejected" label="Rejected" />
      </Tabs>

      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}

      {/* Content */}
      {redemptions.length > 0 ? (
        redemptions.map((r) => (
          <Card
            key={r.id}
            sx={{
              mb: 3,
              borderRadius: 3,
              boxShadow: 3,
              overflow: "hidden",
            }}
          >
            <CardHeader
              title={<Typography fontWeight="bold">{r.reward}</Typography>}
              subheader={`Requested by ${r.customer}`}
              action={
                <Chip
                  label={r.status.toUpperCase()}
                  color={
                    r.status === "approved"
                      ? "success"
                      : r.status === "rejected"
                      ? "error"
                      : "warning"
                  }
                />
              }
            />
            <CardContent>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Points Used
                  </Typography>
                  <Typography fontWeight="medium">{r.pointsUsed}</Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Date
                  </Typography>
                  <Typography fontWeight="medium">
                    {new Date(r.createdAt).toLocaleDateString()}{" "}
                    {new Date(r.createdAt).toLocaleTimeString()}
                  </Typography>
                </Grid>
                <Grid
                  size={{ xs: 12, md: 5 }}
                  display="flex"
                  justifyContent={{ xs: "flex-start", md: "flex-end" }}
                  alignItems="center"
                  gap={2}
                >
                  {r.status === "pending" && (
                    <>
                      <Button
                        variant="contained"
                        color="success"
                        disabled={loading}
                        onClick={() => handleUpdateStatus(r.id, "approved")}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        disabled={loading}
                        onClick={() => handleUpdateStatus(r.id, "rejected")}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography textAlign="center" color="text.secondary" sx={{ mt: 6 }}>
          No {currentTab} redemptions found
        </Typography>
      )}
    </Box>
  );
}
