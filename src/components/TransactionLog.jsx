import React from "react";
import Header from "./Header";
import { Box } from "@mui/material";
import { PageTitle } from "./ContentSections";
const TransactionLog = () => {
  return (
    <>
      <PageTitle
        title={"Transaction Log"}
        desc={"View all your past transactions, payments, and billing activity"}
      />
    </>
  );
};

export default TransactionLog;
