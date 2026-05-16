import React from "react";
import { Typography } from "@mui/material";

const NoDataMessage = ({ currentDate }) => (
  <Typography pl={5}>No data found for the current date: {currentDate}</Typography>
);

export default NoDataMessage;
