import {
  ColourSchemeButton,
  Logo,
  Navbar,
} from "@diamondlightsource/sci-react-ui";
import { topBarHeight } from "./layoutConstants";
import {
  Box,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { Menu } from "lucide-react";
import type { Theme } from "@mui/material/styles";

const TopBar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {
  return (
    <Navbar
      surface="surface"
      variant="base"
      containerWidth={false}
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: topBarHeight,
        zIndex: (theme: Theme) => theme.zIndex.drawer + 1,
        borderBottom: (theme: Theme) =>
          `1px solid ${theme.palette.border.subtle}`,
      }}
      leftSlot={
        <Stack direction="row" alignItems="center">
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </IconButton>
          <Box
            sx={{ mr: 2, width: 100, display: "flex", alignItems: "center" }}
          >
            <Logo />
          </Box>
          <Divider
            orientation="vertical"
            variant="middle"
            flexItem
            sx={{ borderColor: "currentColor", opacity: 0.3 }}
          />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ ml: 1.5, mr: 1.25 }}
          >
            MMGHub
          </Typography>
        </Stack>
      }
      rightSlot={<ColourSchemeButton />}
    />
  );
};

export default TopBar;
