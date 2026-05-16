import React from "react";
import { CircularProgress, Grid } from "@mui/material";

const LoadingIndicator = () => (
  <Grid container justifyContent="center" alignItems="center">
    <CircularProgress size="4rem" />
  </Grid>
);

export default LoadingIndicator;
