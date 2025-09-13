import {Topbar} from "@/components/Topbar.tsx";
import {Container} from "@mui/material";
import {FileManager} from "@/components/FileManager.tsx";

function App() {
    return (
        <>
            <Topbar/>
            <Container sx={{paddingY: 5}}>
                <FileManager/>
            </Container>
        </>
    )
}

export default App
