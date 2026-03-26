import { Box } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';

export default function SocialNetworks() {
    return (
        <Box
            component="div"
            sx={{ display: 'flex', mt: 1, justifyContent: 'center', alignItems: 'center', gap: 2 }}>
            <a href="https://github.com/Eman-Ashraf08" target="_blank" rel="noreferrer">
                <GitHubIcon />
            </a>
        </Box>
    )
}
