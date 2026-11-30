export const cyberEn = {
  title: 'Cybersecurity & Automation | CiberPTY',
  description:
    'Blue Team, Red Team, digital forensics, AI automation and secure infrastructure for teams that cannot stop.',
  hero: {
    kicker: 'Cybersecurity & Automation',
    titleA: 'Active defense for',
    titleB: 'critical infrastructure',
    lead: 'Blue Team, Red Team and an AI-assisted SOC, on Zero Trust.',
    cta: 'Request assessment',
    stats: [
      { num: '24/7', label: 'Coverage' },
      { num: 'Zero Trust', label: 'Architecture' },
      { num: 'AI agents', label: 'Assisted SOC' }
    ],
    termTitle: 'soc-console@ciberpty:~$',
    termLines: [
      'Blue Team active | Coordinated response',
      'Ethical Red Team | Control validation',
      'Agent-assisted SOC | Automated triage',
      'Digital forensics | Evidence preservation'
    ],
    ticker: ['ZERO TRUST', 'WAZUH SIEM', 'BLUE TEAM', 'ETHICAL RED TEAM', 'DIGITAL FORENSICS', 'SOC + AI AGENTS', 'LINUX HARDENING', 'VERIFIED BACKUPS']
  },
  firewall: {
    head: 'posture.stack',
    live: 'ACTIVE',
    readouts: [
      { label: 'SIEM', value: 'Wazuh', ok: true },
      { label: 'Access', value: 'Zero Trust', ok: true },
      { label: 'Backups', value: 'Verified', ok: true }
    ]
  },
  services: {
    title: 'The whole security cycle',
    stackLabel: 'Tools',
    items: [
      { num: 'SVC.01', icon: 'shield', title: 'Blue Team Operations', line: 'Detection, response and hardening.', stack: ['Wazuh', 'Hardening', 'IR Playbooks', 'SIEM'] },
      { num: 'SVC.02', icon: 'crosshair', title: 'Red Team Assessments', line: 'Ethical attacks to test your defenses.', stack: ['Recon', 'Exploitation', 'Reporting'] },
      { num: 'SVC.03', icon: 'fingerprint', title: 'Digital Forensics', line: 'Evidence and the incident timeline.', stack: ['Volatility', 'Autopsy', 'Timeline'] },
      { num: 'SVC.04', icon: 'gavel', title: 'Cyber Legal', line: 'Evidence ready for your legal counsel.', stack: ['Compliance', 'Governance', 'Reporting'] },
      { num: 'SVC.05', icon: 'cpu', title: 'AI Agent Automation', line: 'Alert triage with a human in command.', stack: ['Agents', 'LLMs', 'n8n'] },
      { num: 'SVC.06', icon: 'server', title: 'Secure Infrastructure', line: 'Linux, Docker and Proxmox, segmented and backed up.', stack: ['Linux', 'Docker', 'Proxmox'] }
    ]
  },
  telemetry: {
    title: 'Live visibility',
    mapTitle: 'GLOBAL THREAT MAP',
    legend: 'SIMULATION · LIVE',
    meters: [
      { label: 'EPS', val: '12,840', pct: 88 },
      { label: 'CPU', val: '34%', pct: 34 },
      { label: 'MEM', val: '61%', pct: 61 },
      { label: 'NET', val: '482MB/s', pct: 78 }
    ]
  },
  method: {
    title: 'Four phases. Evidence in every one.',
    steps: [
      { n: '01', title: 'Technical discovery', desc: 'Critical asset mapping, attack surface and gaps against baseline.' },
      { n: '02', title: 'Action plan', desc: 'Prioritization by impact, KPIs and change windows.' },
      { n: '03', title: 'Implementation', desc: 'Incremental deployment with testing, evidence and documented rollback.' },
      { n: '04', title: 'Continuous operation', desc: 'Monitoring, continuous improvement and knowledge transfer.' }
    ]
  },
  stack: {
    title: 'Tools in production',
    items: [
      { name: 'Linux', icon: '/icons/linux.svg' },
      { name: 'Python', icon: '/icons/python.svg' },
      { name: 'Docker', icon: '/icons/docker.svg' },
      { name: 'Ansible', icon: '/icons/ansible.svg' },
      { name: 'MariaDB', icon: '/icons/mariadb.svg' },
      { name: 'n8n', icon: '/icons/n8n.svg' },
      { name: 'Proxmox', icon: '/icons/proxmox.svg' },
      { name: 'Wazuh', icon: '/icons/wazuh.svg' }
    ]
  },
  cta: {
    title: 'Ready for your next assessment',
    lead: 'We map your risks and tell you where to start.',
    button: 'Request assessment'
  }
};
