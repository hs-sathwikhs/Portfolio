import styled from 'styled-components';
import { Band, Shell, Meta } from '../ui/Primitives';
import Reveal from '../ui/Reveal';
const Grid = styled.div`
  display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2rem; margin-top: 2rem;
  > div { border-top: 1px solid ${(p) => p.theme.ruleStrong}; padding-top: 1rem; }
  p { font-size: 0.91rem; color: ${(p) => p.theme.graphite}; margin-top: 0.65rem; }
  @media (max-width: 700px) { grid-template-columns: 1fr; gap: 1.25rem; }
`;
export default function Stack() {
  return <Band id="stack" data-reading-section><Shell>
    <Reveal><h2>Tools, in context.</h2></Reveal>
    <Grid>
      <Reveal><Meta>Cloud & network security</Meta><p>I plan Azure VNets, NSGs and Entra ID access, and study firewall policies across Palo Alto, Check Point and Fortinet.</p></Reveal>
      <Reveal delay={.06}><Meta>Security practice</Meta><p>I use Burp Suite and Postman for web and API testing, Wireshark for packet analysis, and Nmap in Linux labs.</p></Reveal>
      <Reveal delay={.12}><Meta>Building systems</Meta><p>I build Python APIs with FastAPI, test with pytest and GitHub Actions, and verify releases on Docker and Kubernetes.</p></Reveal>
    </Grid>
  </Shell></Band>;
}
