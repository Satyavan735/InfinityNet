import { Box } from "@mui/material";
import React from "react";
import Header from "./Header";
import { PageTitle } from "./ContentSections";

const ReportIssue = () => {
  return (
    <>
      <PageTitle
        title={"Report an Issue"}
        desc={
          "Submit service-related problems or billing concerns for quick resolution"
        }
      />
    </>
  );
};

export default ReportIssue;
