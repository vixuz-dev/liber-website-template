import React, { Fragment, useState, useEffect } from "react";
import {
  TableRow,
  TableCell,
  Paper,
  TableContainer,
  Table,
  TableBody,
  Typography,
  Box,
} from "@material-ui/core";
import { getCredits } from "../../../api/creditsApi";
import { notification } from "../../../utils/notification";
import TableSkeleton from "../../sharedComponents/TableSkeleton";
import TableHeader from "./TableHeader";
import useLogout from "../../../hooks/useLogout";
import NotFoundRows from "../../sharedComponents/NotFoundRows";
import ListCreditsStyle from "./ListCreditsStyle";
import RemoveIcon from "@material-ui/icons/Remove";
import AddIcon from "@material-ui/icons/Add";
import { useDispatch, useSelector } from "react-redux";
import { selectUserInformation, setCredits } from "../../../store/reducers/user/UserInformationSlice";

const ListCredits = () => {
  const classes = ListCreditsStyle();
  const [logout] = useLogout();
  const dispatch = useDispatch()

  const [loading, setLoading] = useState(false);
  const [rowsData, setRowsData] = useState([]);
  const userInfo = useSelector(selectUserInformation)
  const credits = userInfo.credits

  useEffect(() => {
    setLoading(true);

    getCredits()
      .then((res) => {
        if (res.data.status_Code === 200) {
          dispatch(setCredits(res.data.actual_credits));
          setRowsData(res.data.credits_history);
        } else if (res.data.status_Code === 401) {
          notification("La sesión ha caducado", "error");
          logout();
        } else {
          notification("Ocurrió un error al recuperas las guías", "error");
        }
      })
      .catch(() => {
        notification(
          "Error de conexión, no se pudieron recuperar las guías",
          "error"
        );
      })
      .finally(() => {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      <Typography
        className={classes.textAmount}
        variant="h5"
        id="tableTitle"
        component="div"
      >
        $ {credits}
      </Typography>
      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          className={classes.textMovements}
          id="tableTitle"
          component="div"
        >
          Movimientos
        </Typography>
        {/*  <FormControlLabel
          control={
            <Switch
              checked={false}
              //onChange={handleShowGuides}
              name="actualizar"
            />
          }
          style={{
            justifyContent: "left",
            marginBottom: 15,
            marginLeft: 5,
          }}
          labelPlacement="start"
          label={
            <Typography className={classes.switch}>
              Mostrar movimientos de más de 6 meses
            </Typography>
          }
        /> */}
      </Box>
      <div className={classes.content}>
        <Paper className={classes.container}>
          <TableContainer>
            <Table
              aria-labelledby="tableTitle"
              size={"small"}
              aria-label="enhanced table"
            >
              <TableHeader />
              <TableBody>
                {!loading ? (
                  rowsData.length > 0 ? (
                    rowsData.map((row, index) => {
                      return (
                        <TableRow tabIndex={-1} key={index}>
                          <TableCell align="left" className={classes.text}>
                            {row.type_case === "Aumento" ? (
                              <AddIcon
                                style={{ color: "#056705ab", fontSize: 20 }}
                              />
                            ) : (
                              <RemoveIcon
                                style={{ color: "#ff000070", fontSize: 20 }}
                              />
                            )}
                          </TableCell>
                          <TableCell align="left" className={classes.text}>
                            {row.amount}
                          </TableCell>
                          <TableCell align="left" className={classes.text}>
                            {row.description_case}
                          </TableCell>
                          <TableCell align="left" className={classes.text}>
                            {row.before_balance}
                          </TableCell>
                          <TableCell align="left" className={classes.text}>
                            {row.after_balance}
                          </TableCell>
                          <TableCell align="left" className={classes.text}>
                            {row.register_date}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <NotFoundRows
                      colSpan={7}
                      text="No se encontraron movimientos"
                    />
                  )
                ) : (
                  <TableSkeleton rowsNum={5} columnsNum={7} />
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </div>
    </Fragment>
  );
};

export default ListCredits;
