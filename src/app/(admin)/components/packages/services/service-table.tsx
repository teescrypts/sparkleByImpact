import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Tooltip,
  Box,
} from "@mui/material";
import { Edit, Trash2 } from "lucide-react";
import { ServiceTypeWithTempId } from "../edit-residential";

export default function ServicesTable({
  onDelete,
  services,
  handleOpen,
}: // onAdd,
{
  onDelete: (tempId: string) => void;
  services: ServiceTypeWithTempId[];
  handleOpen: (service: ServiceTypeWithTempId) => void;
  // onAdd?: (name: string) => void;
}) {
  return (
    <Box sx={{ width: "100%", overflowX: "auto" }}>
      <Table sx={{ minWidth: 400 }}>
        {/* Header */}
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                fontWeight: 600,
                borderBottom: "2px solid",
                borderColor: "divider",
                bgcolor: "background.default",
              }}
            >
              Service Name
            </TableCell>
            <TableCell
              align="right"
              sx={{
                fontWeight: 600,
                borderBottom: "2px solid",
                borderColor: "divider",
                bgcolor: "background.default",
                width: 120, // fixed width for actions column
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        {/* Body */}
        <TableBody>
          {services.map((service, index) => (
            <TableRow
              key={index}
              hover
              sx={{
                "&:last-child td": { borderBottom: 0 },
                "& td": {
                  borderBottom: "1px solid",
                  borderColor: "divider",
                },
                transition: "background-color 0.2s",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              {/* Service name with ellipsis + tooltip */}
              <TableCell
                sx={{
                  maxWidth: 300,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                <Tooltip title={service.name}>
                  <span>{service.name}</span>
                </Tooltip>
              </TableCell>

              {/* Actions */}
              <TableCell
                align="right"
                sx={{
                  whiteSpace: "nowrap", // keeps buttons on one line
                }}
              >
                <IconButton
                  onClick={() => handleOpen(service)}
                  sx={{
                    mr: 1,
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  <Edit size={18} />
                </IconButton>
                <IconButton
                  onClick={() => onDelete(service.tempId)}
                  color="error"
                  sx={{
                    "&:hover": { bgcolor: "error.lighter" },
                  }}
                >
                  <Trash2 size={18} />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
