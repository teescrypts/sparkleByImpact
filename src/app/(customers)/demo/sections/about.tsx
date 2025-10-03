"use client";

import CheckCircle from "@/app/icons/untitled-ui/duocolor/checked-circle";
import Settings from "@/app/icons/untitled-ui/duocolor/settings";
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  useTheme,
  SvgIcon,
  Container,
} from "@mui/material";
import { motion } from "framer-motion";
import { useRouter } from "nextjs-toploader/app";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import PeopleIcon from "@mui/icons-material/People";
// import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
// import FavoriteIcon from "@mui/icons-material/Favorite";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";

const stats = [
  { icon: <Settings />, value: "1000+", label: "Happy Customers" },
  { icon: <Settings />, value: "5+", label: "Years Experience" },
  { icon: <Settings />, value: "100%", label: "Satisfaction Rate" },
  { icon: <Settings />, value: "24/7", label: "Support Available" },
];

const whyChooseUs = [
  "Licensed & Insured",
  "Flexible Scheduling",
  "Satisfaction Guarantee",
  "Competitive Pricing",
];

export default function AboutUsSection({
  admin,
}: {
  admin: string | undefined;
}) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, md: 6 },
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={8} alignItems="center">
          {/* LEFT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Badge */}
              <Typography
                variant="overline"
                sx={{
                  px: 2,
                  py: 0.5,
                  borderRadius: "20px",
                  border: `1px solid ${theme.palette.primary.main}`,
                  color: theme.palette.primary.main,
                  fontWeight: "bold",
                }}
              >
                About Sparkle Clean Co
              </Typography>

              {/* Main Heading */}
              <Typography
                variant="h3"
                fontWeight="bold"
                mt={2}
                mb={2}
                color="text.primary"
              >
                Trusted Cleaning Professionals Since 2019
              </Typography>

              {/* Description */}
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ lineHeight: 1.7 }}
              >
                We&apos;re a family-owned cleaning service dedicated to making your
                life easier and your spaces healthier. Our experienced team uses
                eco-friendly products and proven techniques to deliver
                exceptional results every time.
              </Typography>

              {/* Why Choose Us */}
              <Typography variant="h5" fontWeight="600" mt={4} mb={2}>
                Why Choose Us?
              </Typography>
              <Grid container spacing={2}>
                {whyChooseUs.map((item, i) => (
                  <Grid
                    size={{ xs: 12, sm: 6 }}
                    key={i}
                    display="flex"
                    alignItems="center"
                  >
                    <SvgIcon
                      sx={{
                        color: theme.palette.success.main,
                        fontSize: 20,
                        mr: 1,
                      }}
                    >
                      <CheckCircle />
                    </SvgIcon>

                    <Typography variant="body1" color="text.primary">
                      {item}
                    </Typography>
                  </Grid>
                ))}
              </Grid>

              {/* CTA Button */}
              <Button
                variant="contained"
                size="large"
                sx={{
                  mt: 4,
                  borderRadius: "30px",
                  px: 5,
                  textTransform: "none",
                }}
                onClick={() =>
                  router.push(
                    admin ? `/demo/booking?admin=${admin}` : `/demo/booking`
                  )
                }
              >
                Book A Cleaning
              </Button>
            </motion.div>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Commitment Card */}
              <Paper
                elevation={3}
                sx={{
                  borderRadius: 4,
                  p: 4,
                  mb: 4,
                  background: theme.palette.background.paper,
                }}
              >
                <Typography variant="h5" fontWeight="600" mb={2}>
                  Our Commitment
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  fontStyle="italic"
                  sx={{ lineHeight: 1.7 }}
                >
                  &quot;At Sparkle Clean Co, we believe everyone deserves to come
                  home to a clean, healthy environment. That&apos;s why we go above
                  and beyond to ensure every surface sparkles and every room
                  feels fresh.&quot;
                </Typography>
                <Typography
                  variant="subtitle1"
                  fontWeight="600"
                  color="primary"
                  mt={2}
                >
                  - Sarah Johnson, Founder
                </Typography>
              </Paper>

              {/* Stats */}
              <Grid container spacing={3}>
                {stats.map((stat, i) => (
                  <Grid size={{ xs: 6, sm: 6 }} key={i}>
                    <Paper
                      elevation={1}
                      sx={{
                        textAlign: "center",
                        borderRadius: 3,
                        p: 3,
                        transition: "0.3s",
                        "&:hover": { transform: "translateY(-4px)" },
                      }}
                    >
                      <SvgIcon
                        sx={{
                          fontSize: 36,
                          color: theme.palette.primary.main,
                          mb: 1,
                        }}
                      >
                        {stat.icon}
                      </SvgIcon>

                      <Typography variant="h6" fontWeight="bold">
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
