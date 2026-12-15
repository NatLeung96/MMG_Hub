import { Box, GlobalStyles } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import { topBarHeight } from "./layoutConstants";
import TopBar from "./TopBar";
import { SidebarNav } from "@diamondlightsource/sci-react-ui";
import { useState } from "react";
import { LucideLayoutDashboard } from "lucide-react";

const Layout = () => {
  const [sidebarOpen, setSideBarOpen] = useState<boolean>(true);
  return (
    <Box sx={{ display: "flex", height: "100%" }}>
      <GlobalStyles
        styles={{
          html: { height: "100%" },
          body: { height: "100%" },
          "#root": { height: "100%" },
        }}
      />
      <TopBar open={sidebarOpen} setOpen={setSideBarOpen} />
      <SidebarNav
        open={sidebarOpen}
        setOpen={setSideBarOpen}
        navigation={[
          {
            navItems: [
              {
                label: "Dashboard",
                icon: <LucideLayoutDashboard />,
                linkProps: {
                  to: "/dashboard",
                  component: NavLink,
                },
              },
            ],
          },
        ]}
      />
      <Box
        component="main"
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          minWidth: 0,
          position: "relative",
        }}
      >
        <Box sx={{ height: topBarHeight, flexShrink: 0 }} />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
