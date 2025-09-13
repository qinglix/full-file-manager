import {Stack, Typography} from "@mui/material";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import {
    DataGrid,
    type GridColDef,
    type GridRowSelectionModel,
    type GridSortModel,
} from "@mui/x-data-grid";
import {useMemo, useRef, useState} from "react";
import type {FileDataGridRow} from "@/types/FileDataGridRow.ts";
import {FileThumbnail} from "@/components/FileThumbnail.tsx";
import {convertByteToMegabyte} from "@/utils";
import {FileQuickActions} from "@/components/FileQuickActions.tsx";
import {useConfirm} from "@/hooks/useConfirm.ts";
import {useFileDeleteMutation} from "@/services/useFileDeleteMutation.ts";
import {useFileManagerStore} from "@/store/useFileManagerStore.ts";
import {useFilesQuery} from "@/services/useFilesQuery.ts";
import {BulkActions} from "@/components/BulkActions.tsx";

const columns: GridColDef<FileDataGridRow>[] = [
    {
        field: "filename",
        headerName: "File Name",
        flex: 1,
        renderCell: ({row}) => (
            <Stack
                sx={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 1,
                    height: 1,
                }}
            >
                <FileThumbnail name={row.filename}/>
                <Typography sx={{fontWeight: 500}} variant="body2">
                    {row.filename}
                </Typography>
            </Stack>
        ),
    },
    {
        field: "size",
        headerName: "Size",
        flex: 1,
        valueFormatter: (value) => convertByteToMegabyte(value),
    },
    {
        field: "dateUploaded",
        headerName: "Date Uploaded",
        flex: 1,
        valueFormatter: (value) => new Date(value).toDateString(),
    },
    {
        field: "action",
        sortable: false,
        pinnable: false,
        type: "actions",
        renderCell: ({row}) => <FileQuickActions {...row} />,
    },
];

export function FilesDataGrid() {
    const [sortModel, setSortModel] = useState<GridSortModel>([
        {field: "dateUploaded", sort: "desc"},
    ]);

    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10,
    });

    const filesQuery = useFilesQuery({paginationModel, sortModel});

    const confirm = useConfirm();

    const fileDeleteMutation = useFileDeleteMutation();

    const selectedFileIds = useFileManagerStore((state) => state.selectedFileIds);
    const updateSelectedFileIds = useFileManagerStore(
        (state) => state.updateSelectedFileIds
    );

    const rowSelectionModel: GridRowSelectionModel = {
        type: "include",
        ids: new Set(selectedFileIds.map((id) => id.toString())),
    };

    function handleRemoveFiles() {
        confirm({
            handleConfirm: () => {
                fileDeleteMutation.mutate(selectedFileIds, {
                    onSuccess: () => {
                        updateSelectedFileIds([]);
                    },
                });
            },
        });
    }

    function handleRowSelectionModelChange(rowSelectionModel: GridRowSelectionModel) {
        updateSelectedFileIds(Array.from(rowSelectionModel.ids).map((id) => id.toString()));
    }

    // function handleRowSelectionModelChange(ids: GridRowSelectionModel) {
    //     updateSelectedFileIds(ids.map((id) => id.toString()));
    // }

    const rowCountRef = useRef(filesQuery.data?.totalFilesCount || 0);

    const rowCount = useMemo(() => {
        if (filesQuery.data?.totalFilesCount !== undefined) {
            rowCountRef.current = filesQuery.data.totalFilesCount;
        }
        return rowCountRef.current;
    }, [filesQuery.data?.totalFilesCount]);

    return (
        <>
            <DataGrid
                sx={(theme) => ({height: `calc(100dvh - ${theme.spacing(52)})`})}
                checkboxSelection
                disableRowSelectionExcludeModel
                rowSelectionModel={rowSelectionModel}
                // rowSelectionModel={selectedFileIds}
                onRowSelectionModelChange={handleRowSelectionModelChange}
                rows={filesQuery.data?.files || []}
                columns={columns}
                rowCount={rowCount}
                loading={filesQuery.isLoading}
                pageSizeOptions={[10, 25, 50, 100]}
                density="comfortable"
                paginationModel={paginationModel}
                paginationMode="server"
                onPaginationModelChange={setPaginationModel}
                onSortModelChange={(newSortModel) => setSortModel(newSortModel)}
            />
            <BulkActions
                actions={[
                    {
                        icon: <DeleteForeverRoundedIcon/>,
                        actionFn: handleRemoveFiles,
                        label: "Delete files",
                    },
                ]}
                ids={selectedFileIds}
            />
        </>
    )
}