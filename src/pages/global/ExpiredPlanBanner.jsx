import React, { useEffect, useState, useRef } from "react";
import { Snackbar, Alert, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { usePlanNotification } from "../../context/PlanNotificationContext";

const ExpiredPlanBanner = () => {
  const { expired } = usePlanNotification();
  const [open, setOpen] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (expired) {
      setOpen(true);

      intervalRef.current = setInterval(() => {
        setOpen(true);
        setTimeout(() => {
          setOpen(false);
        }, 2000);
      }, 20000);
    } else {
      setOpen(false);
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [expired]);

  if (!expired) return null;

  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      onClose={handleClose}
    >
      <Alert
        severity="error"
        variant="filled"
        sx={{ width: "100%" }}
        onClose={handleClose}
        action={
          <IconButton
            aria-label="close"
            color="inherit"
            size="small"
            onClick={handleClose}
          >
            <CloseIcon fontSize="inherit" />
          </IconButton>
        }
      >
        Your plan has expired. Recharge immediately to enjoy uninterrupted
        services.
      </Alert>
    </Snackbar>
  );
};

export default ExpiredPlanBanner;
