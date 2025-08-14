import React from "react";
import LoaderStyles from "./LoaderStyles";
import LoaderElement from "./LoaderElement";
import { useSelector } from "react-redux";
import { selectIsLoadingInfo } from "../../../store/reducers/Loading/LoadingSlice";

const Loader = () => {
  const classes = LoaderStyles();
  const isLoadingInfo = useSelector(selectIsLoadingInfo);

  return (
    <>
      {isLoadingInfo && (
        <div className={classes.loaderContainer}>
          <LoaderElement />
        </div>
      )}
    </>
  );
};

export default Loader;
