"use client";

import EventAvailable from "@/app/icons/untitled-ui/duocolor/event-available";
import Menu from "@/app/icons/untitled-ui/duocolor/menu";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Divider,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Container,
} from "@mui/material";
import Link from "next/link";
import React, { useState } from "react";

function TopBar({ navLinks }: { navLinks: { label: string; href: string }[] }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div>
      {" "}
      <AppBar position="fixed" elevation={3}>
        <Container maxWidth="xl">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="h2">S</Typography>

              <Box>
                <Typography
                  variant="h6"
                  component={Link}
                  href="/"
                  sx={{ textDecoration: "none", color: "inherit" }}
                >
                  SparklePro
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ display: { xs: "none", sm: "block" } }}
                >
                  Professional cleaning services
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 1,
                alignItems: "center",
              }}
            >
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  color="inherit"
                >
                  {link.label}
                </Button>
              ))}
              <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

              <Button
                variant="contained"
                startIcon={<EventAvailable />}
                component={Link}
                href="/booking"
              >
                Book Now
              </Button>
            </Box>

            <Box sx={{ display: { md: "none" } }}>
              <IconButton edge="end" onClick={() => setDrawerOpen(true)}>
                <Menu />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          sx={{ width: 260 }}
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText
                  primary={<strong>SparklePro</strong>}
                  secondary="Professional cleaning"
                />
              </ListItemButton>
            </ListItem>
            {navLinks.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton component={Link} href={link.href}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </div>
  );
}

export default TopBar;
