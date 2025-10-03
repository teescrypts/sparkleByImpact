"use client";

import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Avatar,
  Menu as MuiMenu,
  MenuItem,
  Divider,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useScrollTrigger,
  Container,
} from "@mui/material";
import { Menu, X, Calendar, Award, User, LogIn, UserCircle } from "lucide-react";
import Link from "next/link";
import { useUserData } from "@/app/guards/customer-auth-guard";
import { useRouter } from "nextjs-toploader/app";

const Navigation = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | false>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [adminId, setAdminId] = useState<string>();

  const router = useRouter();

  useEffect(() => {
    const storedAdminId = localStorage.getItem("adminId");
    if (storedAdminId) setAdminId(storedAdminId);
  }, []);

  const navigationLinks = [
    { name: "Home", href: adminId ? `/demo?admin=${adminId}` : "/demo" },
    {
      name: "About",
      href: adminId ? `/demo/about?admin=${adminId}` : `/demo/about`,
    },
    {
      name: "Blogs",
      href: adminId ? `/demo/blog?admin=${adminId}` : `/demo/blogs`,
    },
    {
      name: "Contact",
      href: adminId ? `/demo/contact?admin=${adminId}` : `/demo/contact`,
    },
  ];

  const userMenuItems = [
    { name: "Appointments", icon: Calendar, href: "/demo/dashboard/bookings" },
    { name: "Loyalty", icon: Award, href: "/demo/dashboard/loyalty" },
    { name: "Account", icon: User, href: "/demo/dashboard/account" },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Adds shadow only when scrolling
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 0 });

  const user = useUserData();
  useEffect(() => {
    if (typeof user === "string") {
      setIsLoggedIn(false);
    } else setIsLoggedIn(true);
  }, [user]);

  return (
    <AppBar
      position="sticky"
      elevation={trigger ? 3 : 0}
      sx={{
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(255, 255, 255, 0.7)", // glass effect
        borderBottom: 1,
        borderColor: "divider",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="h2" color="primary">
              S
            </Typography>

            <Box>
              <Typography
                variant="h6"
                component={Link}
                href={adminId ? `/demo?admin=${adminId}` : "/demo"}
                color="primary"
                sx={{ textDecoration: "none" }}
              >
                SparklePro
              </Typography>
              <Typography
                color="primary"
                variant="caption"
                sx={{ display: { xs: "none", sm: "block" } }}
              >
                Professional cleaning services
              </Typography>
            </Box>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {navigationLinks.map((link) => (
              <Button
                key={link.name}
                href={link.href}
                sx={{ color: "text.primary", fontWeight: 500 }}
              >
                {link.name}
              </Button>
            ))}
          </Box>

          {/* Right side */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 2,
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              size="small"
              onClick={() =>
                router.push(
                  adminId ? `/demo/booking?admin=${adminId}` : "/demo/booking"
                )
              }
              sx={{
                background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
              }}
            >
              Book a Cleaning
            </Button>

            {isLoggedIn && typeof user !== "string" ? (
              <>
                <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
                  <Avatar
                    sx={{ width: 32, height: 32, bgcolor: "primary.main" }}
                  >
                    {`${user.fname} ${user.lname}`
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </Avatar>
                </IconButton>
                <MuiMenu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <Typography variant="body2" fontWeight="bold">
                      {`${user.fname} ${user.lname}`}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                  <Divider />
                  {userMenuItems.map((item) => (
                    <MenuItem
                      key={item.name}
                      onClick={handleMenuClose}
                      component="a"
                      href={item.href}
                    >
                      <item.icon size={16} style={{ marginRight: 8 }} />
                      {item.name}
                    </MenuItem>
                  ))}
                </MuiMenu>
              </>
            ) : (
              <Box>
                <Button
                  href={
                    adminId ? `/demo/sign-in?admin=${adminId}` : `/demo/sign-in`
                  }
                  sx={{ color: "text.primary", fontWeight: 500 }}
                >
                  Sign in
                </Button>
                <Button
                  href={
                    adminId ? `/demo/sign-up?admin=${adminId}` : `/demo/sign-up`
                  }
                  sx={{ color: "text.primary", fontWeight: 500 }}
                >
                  Sign up
                </Button>
              </Box>
            )}
          </Box>

          {/* Mobile menu button */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton onClick={() => setIsMobileMenuOpen(true)}>
              <Menu />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      >
        <Box sx={{ width: 250 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
            }}
          >
            <Typography variant="h6">Menu</Typography>
            <IconButton onClick={() => setIsMobileMenuOpen(false)}>
              <X />
            </IconButton>
          </Box>
          <Divider />
          <List>
            {navigationLinks.map((link) => (
              <ListItem key={link.name} component="a" href={link.href}>
                <ListItemText primary={link.name} />
              </ListItem>
            ))}
          </List>
          <Box sx={{ p: 2 }}>
            <Button
              variant="contained"
              fullWidth
              onClick={() =>
                router.push(
                  adminId ? `/demo/booking?admin=${adminId}` : "/demo/booking"
                )
              }
              sx={{
                background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                boxShadow: "0 4px 14px rgba(25, 118, 210, 0.3)",
              }}
            >
              Book a Cleaning
            </Button>
          </Box>

          {isLoggedIn && typeof user !== "string" ? (
            <>
              <Divider />
              <Box sx={{ display: "flex", alignItems: "center", p: 2 }}>
                <Avatar sx={{ mr: 2, bgcolor: "primary.main" }}>
                  {`${user.fname} ${user.lname}`
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </Avatar>
                <Box>
                  <Typography variant="body2" fontWeight="bold">
                    {`${user.fname} ${user.lname}`}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
              </Box>
              <List>
                {userMenuItems.map((item) => (
                  <ListItem key={item.name} component="a" href={item.href}>
                    <ListItemIcon>
                      <item.icon size={16} />
                    </ListItemIcon>
                    <ListItemText primary={item.name} />
                  </ListItem>
                ))}
              </List>
            </>
          ) : (
            <List>
              <ListItem
                component="a"
                href={
                  adminId ? `/demo/sign-in?admin=${adminId}` : `/demo/sign-in`
                }
              >
                <ListItemIcon>
                  <LogIn size={16} />
                </ListItemIcon>
                <ListItemText primary="Sign in" />
              </ListItem>

              <ListItem
                component="a"
                href={
                  adminId ? `/demo/sign-up?admin=${adminId}` : `/demo/sign-up`
                }
              >
                <ListItemIcon>
                  <UserCircle size={16} />
                </ListItemIcon>
                <ListItemText primary="Sign up" />
              </ListItem>
            </List>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navigation;
