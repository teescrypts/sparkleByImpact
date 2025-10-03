import { useActionState, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  IconButton,
  Box,
  Divider,
} from "@mui/material";
import { MapPin, Edit2, X } from "lucide-react";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType } from "@/app/types";
import { editServiceAra } from "@/app/actions";
import { v4 as uuidv4 } from "uuid";
import notify from "@/app/utils/toast";

export interface ServiceContentType {
  description: string;
  coverageItems: { name: string; _id?: string }[];
  disclaimer: string;
}

interface EditServiceContentType {
  description: string;
  coverageItems: { name: string; _id?: string; id: string }[];
  disclaimer: string;
}

const initialState: ActionStateType = null;

export function ServiceAreaManager({
  content,
}: {
  content: ServiceContentType;
}) {
  const [coverageItems, setCoverageItems] =
    useState<{ name: string; _id?: string; id: string }[]>();
  const [editContent, setEditContent] = useState<EditServiceContentType>();

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const coverageItemWithId = content.coverageItems.map((item) => {
      return { ...item, id: uuidv4() };
    });

    const contentWithId = {
      description: content.description,
      coverageItems: coverageItemWithId,
      disclaimer: content.disclaimer,
    };

    setCoverageItems(coverageItemWithId);
    setEditContent(contentWithId);
  }, [content]);

  const handleCancel = () => {
    const coverageItemWithId = content.coverageItems.map((item) => {
      return { ...item, id: uuidv4() };
    });

    const contentWithId = {
      description: content.description,
      coverageItems: coverageItemWithId,
      disclaimer: content.disclaimer,
    };

    setEditContent(contentWithId);
    setIsEditing(false);
  };

  const addCoverageItem = () => {
    setCoverageItems((prev) => {
      if (prev) {
        return [...prev, { name: "New Coverrage Area", id: uuidv4() }];
      } else {
        return [{ name: "New Coverrage Area", id: uuidv4() }];
      }
    });
  };

  const removeCoverageItem = (id: string) => {
    if (editContent) {
      setEditContent((prev) => {
        if (prev) {
          return {
            description: prev.description,
            disclaimer: prev.disclaimer,
            coverageItems: prev.coverageItems.filter((item) => item.id !== id),
          };
        }
      });

      setCoverageItems((prev) => {
        if (prev) {
          return prev.filter((item) => item.id !== id);
        }
      });
    }
  };

  const editServicePlus = editServiceAra.bind(
    null,
    coverageItems ? coverageItems : []
  );
  const [state, formAction] = useActionState(editServicePlus, initialState);

  useEffect(() => {
    if (state) {
      if ("ok" in state && state.ok) {
        notify(state.message);
        setIsEditing(false);
      } else if ("error" in state) {
        setMessage(state.error);
        setIsEditing(false);
      }
    }
  }, [state]);

  return (
    <Card
      sx={{
        boxShadow: 3,
        background: "linear-gradient(145deg, #f8f9fa, #ffffff)",
      }}
    >
      <form action={formAction}>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1}>
              <MapPin size={20} color="#1976d2" />
              <Typography variant="h6">Service Areas</Typography>
            </Box>
          }
          subheader="Coverage areas for your cleaning services"
          action={
            !isEditing ? (
              <Button
                variant="outlined"
                size="small"
                onClick={() => setIsEditing(true)}
                startIcon={<Edit2 size={16} />}
              >
                Edit
              </Button>
            ) : (
              <Box display="flex" gap={1}>
                <IconButton color="error" onClick={handleCancel}>
                  <X />
                </IconButton>

                <SubmitButton title={"Save"} isFullWidth={false} />
              </Box>
            )
          }
        />

        <Divider />

        <CardContent>
          {!isEditing ? (
            <Box>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {content.description}
              </Typography>

              <Typography variant="body2" fontWeight="bold" sx={{ mb: 1 }}>
                Coverage includes:
              </Typography>

              <ul style={{ marginLeft: "1.2rem", marginBottom: "1rem" }}>
                {content.coverageItems.map((item, index) => (
                  <li key={index}>
                    <Typography variant="body2">{item.name}</Typography>
                  </li>
                ))}
              </ul>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 2, display: "block" }}
              >
                {content.disclaimer}
              </Typography>
            </Box>
          ) : (
            <Box display="flex" flexDirection="column" gap={3}>
              {/* Description */}
              <TextField
                label="Service Description"
                name="description"
                multiline
                minRows={3}
                defaultValue={editContent ? editContent.description : ""}
                fullWidth
              />

              {/* Coverage Items */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Coverage Areas
                </Typography>
                <Box display="flex" flexDirection="column" gap={1}>
                  {coverageItems ? (
                    coverageItems.map((item) => (
                      <Box key={item.id} display="flex" gap={1}>
                        <TextField
                          defaultValue={item.name}
                          onChange={(e) =>
                            setCoverageItems((prev) => {
                              if (!prev) return [];

                              return prev.map((ci) =>
                                ci.id === item.id
                                  ? { ...ci, name: e.target.value }
                                  : ci
                              );
                            })
                          }
                          fullWidth
                          size="small"
                        />
                        <IconButton
                          color="error"
                          onClick={() => removeCoverageItem(item.id)}
                        >
                          <X size={16} />
                        </IconButton>
                      </Box>
                    ))
                  ) : (
                    <Typography textAlign={"center"} variant="body2">
                      No Covergae Area found
                    </Typography>
                  )}
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={addCoverageItem}
                    fullWidth
                  >
                    Add Coverage Area
                  </Button>
                </Box>
              </Box>

              {/* Disclaimer */}
              <TextField
                label="Disclaimer"
                name="disclaimer"
                defaultValue={editContent ? editContent.disclaimer : ""}
                fullWidth
                size="small"
              />

              {message && (
                <Typography
                  variant="subtitle2"
                  color="error"
                  textAlign={"center"}
                >
                  {message}
                </Typography>
              )}
            </Box>
          )}
        </CardContent>
      </form>
    </Card>
  );
}
