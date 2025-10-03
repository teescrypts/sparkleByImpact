"use client";

import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  useTheme,
} from "@mui/material";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const theme = useTheme();
  const [adminId, setAdminId] = useState<string>();

  useEffect(() => {
    const storedAdminId = localStorage.getItem("adminId");
    if (storedAdminId) setAdminId(storedAdminId);
  }, []);

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: theme.palette.grey[900],
        color: "white",
        pt: 8,
        pb: 4,
        mt: 10,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={6}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              SparklePro
            </Typography>
            <Typography variant="body2" color="grey.400" mb={2}>
              Transforming spaces with professional cleaning services you can
              trust. Reliable, thorough, and customer-focused.
            </Typography>

            <Box display="flex" gap={2}>
              <IconButton color="inherit" size="small">
                <Facebook size={18} />
              </IconButton>
              <IconButton color="inherit" size="small">
                <Instagram size={18} />
              </IconButton>
              <IconButton color="inherit" size="small">
                <Twitter size={18} />
              </IconButton>
              <IconButton color="inherit" size="small">
                <Linkedin size={18} />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, md: 2, sm: 6 }}>
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              Quick Links
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link
                href={
                  adminId ? `/demo/booking?admin=${adminId}` : "/demo/booking"
                }
                underline="hover"
                color="inherit"
              >
                Book a Cleaning
              </Link>
              <Link
                href={adminId ? `/demo/blog?admin=${adminId}` : `/blogs`}
                underline="hover"
                color="inherit"
              >
                Blogs
              </Link>
              <Link
                href={adminId ? `/demo/about?admin=${adminId}` : `/about`}
                underline="hover"
                color="inherit"
              >
                About Us
              </Link>
              <Link
                href={adminId ? `/demo/contact?admin=${adminId}` : `/contact`}
                underline="hover"
                color="inherit"
              >
                Contact
              </Link>
            </Box>
          </Grid>

          {/* Services */}
          <Grid size={{ xs: 12, md: 3, sm: 6 }}>
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              Services
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link
                href={
                  adminId ? `/demo/booking?admin=${adminId}` : "/demo/booking"
                }
                underline="hover"
                color="inherit"
              >
                Residential Cleaning
              </Link>
              <Link
                href={
                  adminId ? `/demo/booking?admin=${adminId}` : "/demo/booking"
                }
                underline="hover"
                color="inherit"
              >
                Commercial Cleaning
              </Link>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              Contact Us
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Mail size={18} />
              <Typography variant="body2">support@sparkleclean.com</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Phone size={18} />
              <Typography variant="body2">+1 (555) 123-4567</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <MapPin size={18} />
              <Typography variant="body2">
                123 Main St, City, Country
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)", my: 4 }} />
        <Typography variant="body2" color="grey.500" align="center">
          © {new Date().getFullYear()} SparkleClean. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
