import React from "react";
import { Box, IconButton, useTheme } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";
import InputBase from "@mui/material/InputBase";

import {
  FontAwesomeIcon,
  NotificationsRoundedIcon,
  SettingsRoundedIcon,
  faCircleUser,
  LightModeOutlinedIcon,
  DarkModeOutlinedIcon,
  SearchIcon
} from "../../assets/js/icons";
const Topbar = ({ isCollapsed }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const colorMode = useContext(ColorModeContext);

  //Instead of div using box it is same as div it allows write css

  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        p={2}
        position="fixed"
        backgroundColor={
          theme.palette.mode === "dark" ? colors.primary[500] : "#fcfcfc"
        }
        top={0}
        left={isCollapsed ? "80px" : "260px"}
        width={isCollapsed ? "calc(100% - 80px)" : "calc(100% - 260px)"}
        transition="width 0.3s ease"
        zIndex={1000}
      >
        {/* SEARCH BAR */}
        <Box
          display="flex"
          backgroundColor={colors.primary[400]}
          borderRadius="3px"
        >
          {/* InputSection for search */}
          <InputBase sx={{ ml: 2, flex: 1 }} placeholder="Search" />
          <IconButton type="button" sx={{ p: 1 }}>
            <SearchIcon />
          </IconButton>
        </Box>
        {/* ICONS */}
        <Box display="flex">
          <IconButton onClick={colorMode.toggleColorMode}>
            {theme.palette.mode === "dark" ? (
              <DarkModeOutlinedIcon />
            ) : (
              <LightModeOutlinedIcon />
            )}
          </IconButton>
          <IconButton>
            <NotificationsRoundedIcon />
          </IconButton>
          <IconButton>
            <SettingsRoundedIcon />
          </IconButton>
          <IconButton>
            <FontAwesomeIcon icon={faCircleUser} />
          </IconButton>
        </Box>
      </Box>
    </>
  );
};

export default Topbar;
