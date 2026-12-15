import { Container, Stack, Typography } from "@mui/material";

const Dashboard = () => {
  return (
    <Container maxWidth={false} sx={{ mt: 3 }}>
      <Stack direction="column" alignItems="center" spacing={3}>
        <Typography variant="h3">Welcome to MMGHub!</Typography>
      </Stack>
    </Container>
  );
};

export default Dashboard;
