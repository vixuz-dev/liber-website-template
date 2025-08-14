import { useContext } from "react";
import { UnsavedChangesContext } from "../context/UnsavedChangesProvider";

export default function useUnsavedChanges() {
  return useContext(UnsavedChangesContext);
}
