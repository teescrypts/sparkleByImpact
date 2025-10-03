"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Grid,
  useTheme,
  Container,
} from "@mui/material";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    feedback:
      "This cleaning service transformed my home! Everything was spotless, fresh, and organized. Highly recommend their deep cleaning package!",
    avatar: "/avatars/sarah.jpg",
  },
  {
    name: "Michael Chen",
    role: "Office Manager",
    feedback:
      "Our office has never looked better. The team is professional, reliable, and always on time. It’s a game-changer for our work environment.",
    avatar: "/avatars/michael.jpg",
  },
  {
    name: "Emily Rodriguez",
    role: "Airbnb Host",
    feedback:
      "They prepare my Airbnb after every guest. Fresh linens, restocked essentials, and everything looks guest-ready. My reviews went up instantly!",
    avatar: "/avatars/emily.jpg",
  },
];

export default function TestimonialsSection() {
  const theme = useTheme();

  return (
    <Box
      id="testimonials-section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, md: 6 },
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Section Header */}
      <Container maxWidth="xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Typography
            variant="h3"
            align="center"
            fontWeight="bold"
            color="text.primary"
          >
            What Our Clients Say
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            mt={1}
            mb={6}
          >
            Trusted by homeowners, offices, and Airbnb hosts
          </Typography>
        </motion.div>

        {/* Testimonials Grid */}
        <Grid container spacing={4}>
          {testimonials.map((t, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 4,
                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                    p: 2,
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    },
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      mb={3}
                      sx={{
                        fontStyle: "italic",
                        lineHeight: 1.6,
                      }}
                    >
                      “{t.feedback}”
                    </Typography>

                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar
                        src={t.avatar}
                        alt={t.name}
                        sx={{ width: 50, height: 50 }}
                      />
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {t.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {t.role}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
