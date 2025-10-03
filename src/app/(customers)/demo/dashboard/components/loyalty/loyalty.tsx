"use client";

import { Box, Container, Grid, Typography } from "@mui/material";
import { PointsBalance } from "./points-balance";
import { ReferralSection } from "./referral-section";
import { RewardsCatalog } from "./rewards-catalog";
import { LoyaltyBalanceType, LoyaltySettingType } from "@/app/types";
import { redemReward } from "@/app/actions";
import { useState } from "react";
import notify from "@/app/utils/toast";

const LoyaltyManagement = ({
  settings,
  balance,
}: {
  settings: LoyaltySettingType;
  balance: LoyaltyBalanceType;
}) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleRewardRedeem = (rewardId: string) => {
    setLoading(true);
    redemReward(rewardId).then((res) => {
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

  const lifetimePoints = balance.totalPoints;
  const usedPoints = balance.transactions
    .filter((trx) => trx.type === "redeem")
    .map((trx) => trx.points);

  const usePointSum = usedPoints.length
    ? usedPoints.reduce((a, b) => a + b, 0)
    : 0;

  const currentPoints = lifetimePoints - usePointSum;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Dashboard Content */}
      <Container sx={{ my: 5 }}>
        <Grid container spacing={4}>
          {/* Left Column */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Box display="flex" flexDirection="column" gap={3}>
              {/* Points Balance */}
              <PointsBalance
                currentPoints={currentPoints}
                lifetimePoints={lifetimePoints}
              />

              {/* Rewards Catalog */}
              {message && (
                <Typography
                  variant="subtitle2"
                  color="error"
                  textAlign={"center"}
                >
                  {message}
                </Typography>
              )}
              <RewardsCatalog
                currentPoints={currentPoints}
                rewards={settings.rewards}
                onRedeem={handleRewardRedeem}
                loading={loading}
              />
            </Box>
          </Grid>

          {/* Right Column */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box display="flex" flexDirection="column" gap={3}>
              {/* Referral Section */}
              <ReferralSection
                minAppointmentsPerMonth={settings.minAppointmentsPerMonth}
                pointsForThreshold={settings.pointsForThreshold}
                pointsPerReferral={settings.pointsPerReferral}
              />

              {/* Activity Timeline */}
              {/* <ActivityTimeline activities={[]} /> */}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LoyaltyManagement;

// Complete 4 consecutive booking in a month to earn point
