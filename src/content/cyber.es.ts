export const cyberEs = {
  title: 'Ciberseguridad & Automatización | CiberPTY',
  description:
    'Blue Team, Red Team, forense digital, automatización con IA e infraestructura segura para equipos que no pueden parar.',
  hero: {
    kicker: 'Ciberseguridad & Automatización',
    titleA: 'Defensa activa para',
    titleB: 'infraestructura crítica',
    lead: 'Blue Team, Red Team y SOC con agentes de IA, sobre Zero Trust.',
    cta: 'Solicitar diagnóstico',
    stats: [
      { num: '24/7', label: 'Cobertura' },
      { num: 'Zero Trust', label: 'Arquitectura' },
      { num: 'Agentes IA', label: 'SOC asistido' }
    ],
    termTitle: 'soc-console@ciberpty:~$',
    termLines: [
      'Blue Team activo | Respuesta coordinada',
      'Red Team ético | Validación de controles',
      'SOC asistido por agentes | Triage automático',
      'Forense digital | Preservación de evidencia'
    ],
    ticker: ['ZERO TRUST', 'WAZUH SIEM', 'BLUE TEAM', 'RED TEAM ÉTICO', 'FORENSE DIGITAL', 'SOC + AGENTES IA', 'HARDENING LINUX', 'BACKUPS VERIFICADOS']
  },
  firewall: {
    head: 'postura.stack',
    live: 'ACTIVO',
    readouts: [
      { label: 'SIEM', value: 'Wazuh', ok: true },
      { label: 'Acceso', value: 'Zero Trust', ok: true },
      { label: 'Backups', value: 'Verificados', ok: true }
    ]
  },
  services: {
    title: 'Todo el ciclo de seguridad',
    stackLabel: 'Herramientas',
    items: [
      { num: 'SVC.01', icon: 'shield', title: 'Blue Team Operations', line: 'Detección, respuesta y hardening.', stack: ['Wazuh', 'Hardening', 'IR Playbooks', 'SIEM'] },
      { num: 'SVC.02', icon: 'crosshair', title: 'Red Team Assessments', line: 'Ataques éticos para probar tus defensas.', stack: ['Recon', 'Exploitation', 'Reporting'] },
      { num: 'SVC.03', icon: 'fingerprint', title: 'Forense Digital', line: 'Evidencia y línea de tiempo del incidente.', stack: ['Volatility', 'Autopsy', 'Timeline'] },
      { num: 'SVC.04', icon: 'gavel', title: 'Ciber Legal', line: 'Evidencia lista para tu asesoría legal.', stack: ['Compliance', 'Governance', 'Reporting'] },
      { num: 'SVC.05', icon: 'cpu', title: 'Automatización con agentes de IA', line: 'Triage de alertas con humano al mando.', stack: ['Agentes', 'LLMs', 'n8n'] },
      { num: 'SVC.06', icon: 'server', title: 'Infraestructura Segura', line: 'Linux, Docker y Proxmox, segmentados y respaldados.', stack: ['Linux', 'Docker', 'Proxmox'] }
    ]
  },
  telemetry: {
    title: 'Visibilidad en vivo',
    mapTitle: 'GLOBAL THREAT MAP',
    legend: 'SIMULACIÓN · EN VIVO',
    meters: [
      { label: 'EPS', val: '12,840', pct: 88 },
      { label: 'CPU', val: '34%', pct: 34 },
      { label: 'MEM', val: '61%', pct: 61 },
      { label: 'NET', val: '482MB/s', pct: 78 }
    ]
  },
  method: {
    title: 'Cuatro fases. Evidencia en cada una.',
    steps: [
      { n: '01', title: 'Discovery técnico', desc: 'Mapeo de activos críticos, superficie de ataque y gaps contra baseline.' },
      { n: '02', title: 'Plan de acción', desc: 'Priorización por impacto, KPIs y ventanas de cambio.' },
      { n: '03', title: 'Implementación', desc: 'Despliegue incremental con pruebas, evidencia y rollback documentado.' },
      { n: '04', title: 'Operación continua', desc: 'Monitoreo, mejora continua y transferencia de conocimiento.' }
    ]
  },
  stack: {
    title: 'Herramientas en producción',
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
    title: 'Listos para tu próximo diagnóstico',
    lead: 'Mapeamos tus riesgos y te decimos por dónde empezar.',
    button: 'Solicitar diagnóstico'
  }
};
