import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Switch from "@mui/material/Switch";
import { green } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Box, Collapse, Container, Fade } from "@mui/material";
import { useState } from "react";

const theme = createTheme({
  palette: {
    primary: {
      main: green[500],
    },
  },
});

export default function AccordionUsageUpdated() {
  const [valueChecked, setValueChecked] = useState(true);

  return (
    <ThemeProvider theme={theme}>
      <div>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Switch
              checked={valueChecked}
              onChange={() => setValueChecked((prev) => !prev)}
              slotProps={{ input: { "aria-label": "controlled" } }}
              color="primary"
            />
          </AccordionDetails>
        </Accordion>

        <Collapse in={!valueChecked} collapsedSize={200}>
          <Box
            sx={{
              bgcolor: "#ff9800",
              height: "23rem",
              margin: "2rem 0 ",
            }}
          >
            Hello World :)
          </Box>
        </Collapse>
      </div>
    </ThemeProvider>
  );
}
