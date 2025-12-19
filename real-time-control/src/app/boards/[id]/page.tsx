'use client';

import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    Container,
    List,
    ListItem,
    ListItemText,
    TextField,
    Typography
} from "@mui/material";

export default function BoardPage() {

    const [editingTitle, setEdititngTitle] = useState<string>();
    const [editingTaskId, setEdititngTaskId] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);


    const AddTask = () => { }
    const UpdateTaskTitle = () => { }
    const Toggling = () => { }


    return (

        <Container>

            <Box display={"flex"} justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h5" fontWeight={"bold"} >
                    Board Details
                </Typography>
                <Button variant="contained" color="primary" onClick={AddTask}>
                    Add Task
                </Button>
            </Box>

            <List>
                <Box>
                    <ListItem disablePadding secondaryAction={null}>
                        <Checkbox
                            edge="start"
                            checked={Boolean(false)}
                            onClick={Toggling}
                        />


                        {isEditing ? (

                            <TextField
                                value={editingTitle}
                                onChange={e => setEdititngTitle(e.target.value)}
                                onBlur={(e) => {
                                    UpdateTaskTitle();
                                    setEdititngTaskId("0");
                                }}
                                onKeyDown={(e) => {
                                    UpdateTaskTitle();
                                    setEdititngTaskId(null);
                                }}
                                size="small"
                                fullWidth
                                autoFocus
                            />
                        ) : (
                            <ListItemText
                                primary={"Sample Task Title"}
                                sx={{ cursor: 'pointer', textDecoration: 'none' }}
                                onClick={() => {
                                    setEdititngTaskId("0");
                                    setEdititngTitle("Sample Task Title");
                                }}
                            />
                        )}

                    </ListItem>



                </Box>
            </List>

        </Container>

    );
}
