import { Box } from "@mui/material";
import React from "react";
import Header from "./Header";
import { PageTitle } from "./ContentSections";

const TrackStatus = () => {
  return (
    <>
      <PageTitle
        title={"Track Issue Status"}
        desc={
          "Monitor the progress and resolution status of your reported issues"
        }
      />
    </>
  );
};

export default TrackStatus;
