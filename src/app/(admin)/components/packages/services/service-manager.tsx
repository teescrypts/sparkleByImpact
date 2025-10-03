"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardHeader,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { Plus } from "lucide-react";
import ServicesTable from "./service-table";
import { ServiceTypeWithTempId } from "../edit-residential";

export default function ServiceManager({
  onAdd,
  onEdit,
  onDelete,
  services,
}: {
  onAdd: (name: string) => void;
  onEdit: (newName: string, tempId: string) => void;
  onDelete: (tempId: string) => void;
  services: ServiceTypeWithTempId[];
}) {
  const [open, setOpen] = useState(false);
  const [editingService, setEditingService] =
    useState<ServiceTypeWithTempId | null>(null);
  const [serviceName, setServiceName] = useState("");

  const handleOpen = (service?: ServiceTypeWithTempId) => {
    if (service) {
      setEditingService(service);
      setServiceName(service.name);
    } else {
      setEditingService(null);
      setServiceName("");
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setServiceName("");
    setEditingService(null);
  };

  // const handleSave = () => {
  //   if (editingService) {
  //     setServices((prev) =>
  //       prev.map((s) =>
  //         s.id === editingService.id ? { ...s, name: serviceName } : s
  //       )
  //     );
  //   } else {
  //     const newService: CleaningService = {
  //       id: Date.now().toString(),
  //       name: serviceName,
  //     };
  //     setServices((prev) => [...prev, newService]);
  //   }
  //   handleClose();
  // };

  // const handleDelete = (id: string) => {
  //   setServices((prev) => prev.filter((s) => s.id !== id));
  // };

  return (
    <Card>
      <CardHeader
        action={
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={() => handleOpen()}
            size="small"
          >
            Add Service
          </Button>
        }
      />

      <CardContent>
        {services.length > 0 ? (
          <ServicesTable
            services={services}
            handleOpen={handleOpen}
            // onAdd={onAdd}
            // onEdit={onEdit}
            onDelete={onDelete}
          />
        ) : (
          <Box textAlign="center" py={4}>
            <Typography variant="body2" color="text.secondary">
              No services available. Add a new one.
            </Typography>
          </Box>
        )}
      </CardContent>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingService ? "Edit Service" : "Add New Service"}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Service Name"
            type="text"
            fullWidth
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            onClick={() => {
              if (editingService) {
                onEdit(editingService.tempId, serviceName);
                handleClose();
              } else {
                onAdd(serviceName);
                handleClose();
              }
            }}
            variant="contained"
            disabled={!serviceName.trim()}
          >
            {editingService ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}
