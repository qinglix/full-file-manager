import type {FileDataGridRow} from "@/types/FileDataGridRow.ts";
import {useState, type MouseEvent} from "react";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import MoreVertTwoToneIcon from "@mui/icons-material/MoreVertTwoTone";
import {useConfirm} from "@/hooks/useConfirm";
import {useFileDeleteMutation} from "@/services/useFileDeleteMutation";
import {Button, IconButton, Link, Popover, Stack, Typography} from "@mui/material";

type Props = FileDataGridRow;

export function FileQuickActions({id, filename}: Props) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const confirm = useConfirm();

    const fileDeleteMutation = useFileDeleteMutation();

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
        setAnchorEl(event.currentTarget);
    }

    function handleClose() {
        setAnchorEl(null);
    }

    function handleRemoveFiles() {
        confirm({
            handleConfirm: () => {
                fileDeleteMutation.mutate([id]);
            },
        });
    }

    return (
        <>
            <IconButton onClick={handleClick}>
                <MoreVertTwoToneIcon/>
            </IconButton>
            <Popover open={!!anchorEl} anchorEl={anchorEl} onClose={handleClose}>
                <Stack sx={{padding: 1}}>
                    <Link
                        href={`${import.meta.env.VITE_API_URL}/files/${id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Button startIcon={<DownloadRoundedIcon/>}>
                            <Typography variant="body2">Download</Typography>
                            {/*<Typography variant="body2">{filename}</Typography>*/}
                        </Button>
                    </Link>

                    <Button
                        startIcon={<DeleteForeverRoundedIcon/>}
                        onClick={handleRemoveFiles}
                        color="error"
                    >
                        Delete
                    </Button>
                </Stack>
            </Popover>
        </>
    )
}