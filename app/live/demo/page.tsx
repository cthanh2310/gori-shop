import { Container, Typography } from "@mui/material";
import LivePlayerLauncher from "@/components/LivePlayerLauncher";

// Static page: the title and description are in the HTML. Only the small
// launcher ships JS up front; the player chunk loads after "Play".
export default function LiveDemoPage() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Gori Live: weekly insurance Q&amp;A
      </Typography>
      <LivePlayerLauncher thumbnailUrl="https://picsum.photos/seed/gori-live/1280/720" />
      <Typography variant="body1" sx={{ mt: 2 }}>
        Join our advisors live every Friday to compare health and travel plans.
      </Typography>
    </Container>
  );
}
