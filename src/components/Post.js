import { Button, Card, CardActions, CardContent, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
const Post = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        padding: 2,
      }}
    >
      <Card
        sx={{
          fontWeight: 'bold',
          flex: 1,
          backgroundImage:
            'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3RlkJkapNd12qdzu54IuxmEDm2vC9osY7aQ&s")',
          color: 'white',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          padding: 2,
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Keeping Our Minds Sharp in the Age of AI
          </Typography>
          <Typography sx={{ fontSize: '1.4rem', marginTop: 2 }}>
            Artificial Intelligence is one of the most powerful tools ever created, capable of processing information, generating ideas, and automating tasks at speeds no human can match. Yet, with this power comes a subtle danger: the temptation to rely on it for everything. Over time, this dependence can dull our own problem-solving skills, creativity, and ability to think critically.

            To keep our minds sharp, we must stay actively engaged in the process of learning, questioning, and exploring ideas ourselves. AI should be treated as an assistant—helping to refine our work, inspire new directions, and handle repetitive tasks—while we retain ownership of the thinking and decision-making.
          </Typography>
        </CardContent>
        <CardActions>
          <Button component={Link} to="/detail" variant="contained" color="primary">
            Read more
          </Button>
        </CardActions>
      </Card>
      <Card
        sx={{
          flex: 1,
          backgroundImage:
            'url("https://www.nokia.com/sites/default/files/2022-01/cybersecurity4_0.jpg?height=600&width=1920&resize=1")',
          color: 'white',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          padding: 2,
        }}
      >
        <CardContent>
          <Typography variant="h6" > Lessons from the Guard Tower PC</Typography>
          <Typography>In today’s digital landscape, the concepts of security and privacy are often used interchangeably, but they are fundamentally different. Security refers to the measures and technologies put in place to protect systems, networks, and data from unauthorized access, attacks, or damage. Privacy, on the other hand, focuses on the rights and expectations of individuals regarding how their personal information is collected, used, and shared. The Guard Tower PC serves as a metaphorical example to illustrate this distinction. Imagine a guard tower that monitors and defends a fortress—this represents security, constantly scanning for threats and protecting the system's perimeter. However, the mere presence of this guard tower does not guarantee privacy for the people inside. Privacy requires policies, transparency, and control over who accesses the personal data and how it is handled. Even the most secure systems can violate privacy if personal data is collected without consent or misused. Therefore, building a truly trustworthy system demands not only robust security measures but also strong privacy protections that respect users’ rights. Understanding this difference is crucial for developers, policymakers, and users alike, as it shapes how technology is designed and regulated in an increasingly connected world. and users alike, as it shapes how technology is designed and regulated in an increasingly connected world.
</Typography>
        </CardContent>
        <CardActions>
          <Button component={Link} to="/Details" variant="contained" color="primary">
            Read more
          </Button>
        </CardActions>
      </Card>
    </Box>
  );
};

export default Post;
