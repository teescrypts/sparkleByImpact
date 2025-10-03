"use client";

import { useActionState, useCallback, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Switch,
  TextField,
  Button,
  Chip,
  Box,
  Grid,
  Divider,
  Container,
  Stack,
  Badge,
} from "@mui/material";
import { Plus, Edit2, Trash2, Gift, Settings } from "lucide-react";
import { ActionStateType, RewardType, SettingsType } from "@/app/types";
import EmptyState from "@/app/components/empty-state";
import { SubmitButton } from "@/app/components/submit-buttton";
import { DeleteReward, UpdateLoyaltySetting } from "@/app/actions";
import notify from "@/app/utils/toast";
import { AddRewardModal } from "./add-reward-modal";
import { EditRewardModal } from "./edit-reward-modal";
import { useRouter } from "nextjs-toploader/app";

const initialState: ActionStateType = null;

export function LoyaltyPage({
  settings,
  pendingRedeemedPoints,
}: {
  settings: SettingsType;
  pendingRedeemedPoints: number;
}) {
  const [selectedReward, setSelectedReward] = useState<RewardType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isActive, setIsActive] = useState(settings.programActive);

  const router = useRouter();

  const handleAddReward = () => {
    setSelectedReward(null);
    setIsModalOpen(true);
  };

  const handleEditReward = (reward: RewardType) => {
    setSelectedReward(reward);
    setIsModalOpen(true);
  };

  const handleClose = useCallback(() => {
    setSelectedReward(null);
    setIsModalOpen(false);
  }, []);

  const handleDeleteReward = (rewardId: string) => {
    DeleteReward(rewardId).then((result) => {
      if (result) {
        if (result.error) setMessage(result.error);
        if (result.message) notify(result.message);
      }
    });
  };

  const [state, formAction] = useActionState(
    UpdateLoyaltySetting,
    initialState
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state) {
      if (state.error) {
        setMessage(state.error);
      }

      if (state.message) notify(state.message);
    }
  }, [state]);

  return (
    <Container maxWidth="xl" sx={{ my: 5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Loyalty Program
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage rewards and loyalty program settings
          </Typography>
        </Box>

        <Badge
          badgeContent={pendingRedeemedPoints}
          color="error"
          overlap="rectangular"
          sx={{
            "& .MuiBadge-badge": {
              fontSize: "0.75rem",
              fontWeight: 600,
              minWidth: 20,
              height: 20,
            },
          }}
        >
          <Button
            onClick={() => router.push(`/admin/loyalty/redeemed-points`)}
            variant="contained"
            size="small"
          >
            Redeemed Points
          </Button>
        </Badge>
      </Stack>

      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}

      {/* Program Status */}
      <Card>
        <form action={formAction}>
          <CardHeader
            title={
              <Box display="flex" alignItems="center" gap={1}>
                <Settings size={20} />
                <Typography variant="h6">Loyalty Program Settings</Typography>
              </Box>
            }
            action={
              <Chip
                label={settings.programActive ? "Active" : "Paused"}
                color={settings.programActive ? "success" : "default"}
                size="small"
              />
            }
          />
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Configure how customers earn points through referrals and bookings
            </Typography>

            {/* Toggle Program */}
            <Box display="flex" alignItems="center" gap={1.5} mb={4}>
              <Switch
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                name="programActive"
              />
              <Typography variant="body2" fontWeight={500}>
                {isActive
                  ? "Loyalty Program Enabled"
                  : "Enable Loyalty Program"}
              </Typography>
            </Box>

            {/* REFERRAL SECTION */}
            <Box mb={4}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Referral Rewards
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Reward customers when they refer friends who book their first
                cleaning.
              </Typography>

              <TextField
                disabled={!isActive}
                name="pointsPerReferral"
                label="Points per Referral"
                type="number"
                fullWidth
                defaultValue={settings.pointsPerReferral}
                slotProps={{
                  input: {
                    endAdornment: (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 1 }}
                      >
                        pts
                      </Typography>
                    ),
                  },
                }}
              />
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* BOOKING SECTION */}
            <Box mb={4}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Booking Rewards
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Reward customers who complete a certain number of bookings
                within one month.
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    disabled={!isActive}
                    name="minAppointmentsPerMonth"
                    label="Min Appointments per Month"
                    type="number"
                    fullWidth
                    defaultValue={settings.minAppointmentsPerMonth}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ ml: 1 }}
                          >
                            pts
                          </Typography>
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    disabled={!isActive}
                    name="pointsForThreshold"
                    label="Points Awarded"
                    type="number"
                    fullWidth
                    defaultValue={settings.pointsForThreshold}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ ml: 1 }}
                          >
                            pts
                          </Typography>
                        ),
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Save Button */}
            <Box display="flex" justifyContent="flex-end" mt={4}>
              <SubmitButton title={"Save Changes"} isFullWidth={false} />
            </Box>
          </CardContent>
        </form>
      </Card>

      {/* Rewards Section */}
      <Card>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1}>
              <Gift size={20} />
              <Typography variant="h6">
                Rewards ({settings.rewards.length})
              </Typography>
            </Box>
          }
          action={
            <Button
              variant="contained"
              startIcon={<Plus size={18} />}
              onClick={handleAddReward}
            >
              Add Reward
            </Button>
          }
        />
        <CardContent>
          {settings.rewards.length > 0 ? (
            settings.rewards.map((reward) => (
              <Grid container spacing={2} key={reward._id}>
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                  <Card>
                    <CardHeader
                      title={reward.name}
                      action={
                        <Chip
                          label={
                            reward.status === "active"
                              ? "Active"
                              : "Coming Soon"
                          }
                          color={
                            reward.status === "active" ? "success" : "default"
                          }
                          size="small"
                        />
                      }
                    />
                    <CardContent>
                      <Typography variant="body2" color="text.secondary" mb={2}>
                        {reward.description}
                      </Typography>
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                      >
                        <Typography variant="subtitle1" color="primary">
                          {reward.pointsRequired} points
                        </Typography>
                        <Box display="flex" gap={1}>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => handleEditReward(reward)}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => handleDeleteReward(reward._id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            ))
          ) : (
            <EmptyState
              title={"No reward has been added"}
              description="Try adding a reward"
              actionText="Add Reward"
              onAction={handleAddReward}
            />
          )}
        </CardContent>
      </Card>

      <AddRewardModal isOpen={isModalOpen} onClose={handleClose} />

      {selectedReward && (
        <EditRewardModal
          isOpen={isModalOpen}
          onClose={handleClose}
          reward={selectedReward}
        />
      )}
    </Container>
  );
}
