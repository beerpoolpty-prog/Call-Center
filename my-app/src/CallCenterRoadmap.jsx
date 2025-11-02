import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle, Circle, Clock } from 'lucide-react';

const CallCenterRoadmap = () => {
const [expandedPhases, setExpandedPhases] = useState({});
const [selectedPhase, setSelectedPhase] = useState(null);

const roadmap = {
phases: [
{
id: 1,
name: "FASE 1: Infraestructura Base",
duration: "2-3 semanas",
priority: "CRÍTICO",
status: "pending",
components: [
{
name: "Servidor PBX",
tasks: [
"Instalar FreePBX/Asterisk en servidor VPS",
"Configurar troncales SIP",
"Configurar extensiones para vendedores",
"Habilitar grabación automática de llamadas",
"Configurar AMI (Asterisk Manager Interface)"
],
tech: ["Asterisk 20", "FreePBX 17", "MariaDB", "Linux Ubuntu 22.04"]
},
{
name: "Servidor MCP (Model Context Protocol)",
tasks: [
"Configurar servidor Node.js para MCP",
"Implementar endpoints REST API",
"Conexión con PBX via AMI",
"Sistema de colas de procesamiento",
"Webhooks para eventos en tiempo real"
],
tech: ["Node.js 20", "Express", "Redis", "Bull Queue"]
},
{
name: "Base de Datos",
tasks: [
"PostgreSQL para datos estructurados",
"MongoDB para logs y metadatos",
"Schema para llamadas, clientes, grabaciones",
"Índices optimizados para búsqueda",
"Backup automático diario"
],
tech: ["PostgreSQL 15", "MongoDB 7", "pgAdmin", "Backup automatizado"]
},
{
name: "Almacenamiento",
tasks: [
"MinIO o S3 para grabaciones de audio",
"CDN para distribución rápida",
"Política de retención de archivos",
"Compresión automática (MP3 128kbps)",
"Encriptación en reposo"
],
tech: ["MinIO/AWS S3", "FFmpeg", "AES-256 encryption"]
}
]
},
{
id: 2,
name: "FASE 2: Modelo de IA (Cerebro)",
duration: "2-4 semanas",
priority: "CRÍTICO",
status: "pending",
components: [
{
name: "Selección del Modelo IA",
tasks: [
"Evaluar modelos: GPT-4, Claude, Gemini, Llama 3",
"Pruebas de transcripción: Whisper vs Deepgram",
"Análisis de sentimientos: GPT-4 vs modelos especializados",
"Costo-beneficio de cada opción",
"Decisión final y licenciamiento"
],
tech: ["OpenAI API", "Anthropic Claude", "Whisper Large V3", "Deepgram"]
},
{
name: "Pipeline de Procesamiento IA",
tasks: [
"Transcripción automática de llamadas",
"Análisis de sentimientos (positivo/negativo/neutral)",
"Extracción de entidades (nombres, fechas, productos)",
"Detección de intención (compra, queja, consulta)",
"Scoring de calidad de llamada (1-10)",
"Resumen automático de conversación"
],
tech: ["Whisper API", "GPT-4 Turbo", "LangChain", "Vector DB (Pinecone)"]
},
{
name: "Prompts Engineering",
tasks: [
"Prompt para análisis de ventas",
"Prompt para detección de objeciones",
"Prompt para scoring de cliente potencial",
"Prompt para recomendaciones de follow-up",
"Sistema de evaluación de vendedor"
],
tech: ["LangChain", "Prompt templates", "Few-shot learning"]
}
]
},
{
id: 3,
name: "FASE 3: Automatización con N8N",
duration: "1-2 semanas",
priority: "ALTO",
status: "pending",
components: [
{
name: "Workflows N8N",
tasks: [
"Instalar N8N en servidor",
"Workflow: Llamada finalizada → Procesamiento IA",
"Workflow: IA procesada → Actualizar CRM",
"Workflow: Cliente caliente → Notificar supervisor",
"Workflow: Llamada negativa → Alerta automática",
"Workflow: Backup diario de grabaciones"
],
tech: ["N8N", "Webhooks", "Cron jobs", "SMTP"]
},
{
name: "Integraciones",
tasks: [
"Integrar N8N con PBX (AMI events)",
"Integrar N8N con servidor MCP",
"Integrar N8N con OpenAI/Claude API",
"Integrar N8N con CRM",
"Integrar N8N con WhatsApp Business API"
],
tech: ["N8N nodes custom", "REST API", "WebSockets"]
}
]
},
{
id: 4,
name: "FASE 4: App Móvil Android",
duration: "3-4 semanas",
priority: "CRÍTICO",
status: "pending",
components: [
{
name: "App de Grabación",
tasks: [
"UI minimalista para vendedores",
"Grabación automática al iniciar/recibir llamada",
"Detección de estado de llamada",
"Compresión de audio en tiempo real",
"Upload automático al servidor MCP",
"Modo offline con sincronización posterior"
],
tech: ["React Native", "Android Call API", "FFmpeg mobile", "AsyncStorage"]
},
{
name: "Funcionalidades Avanzadas",
tasks: [
"Dashboard del vendedor (estadísticas del día)",
"Historial de llamadas con transcripciones",
"Notas rápidas post-llamada",
"Script de ventas integrado",
"Notificaciones push para follow-ups",
"Integración con WhatsApp Business"
],
tech: ["React Native", "Redux", "Push Notifications", "Deep linking"]
},
{
name: "Seguridad",
tasks: [
"Autenticación JWT",
"Encriptación de audio antes de upload",
"SSL pinning",
"Logs de actividad del vendedor",
"Wipe remoto en caso de pérdida"
],
tech: ["JWT", "AES encryption", "SSL", "Firebase Admin"]
}
]
},
{
id: 5,
name: "FASE 5: CRM Integrado",
duration: "2-3 semanas",
priority: "ALTO",
status: "pending",
components: [
{
name: "Base del CRM",
tasks: [
"Schema de datos de clientes",
"Historial de interacciones",
"Tags y etiquetas personalizables",
"Scoring de clientes (frío/tibio/caliente)",
"Pipeline de ventas",
"Tareas y recordatorios automáticos"
],
tech: ["PostgreSQL", "REST API", "GraphQL opcional"]
},
{
name: "Análisis de Comportamiento",
tasks: [
"Detección de emociones por llamada",
"Patrón de compra del cliente",
"Frecuencia de contacto óptima",
"Mejor horario para llamar",
"Predicción de cierre de venta",
"Churn risk detection"
],
tech: ["Python ML", "scikit-learn", "TensorFlow Lite"]
},
{
name: "Dashboard CRM",
tasks: [
"Vista 360° del cliente",
"Timeline de interacciones",
"Reproductor de grabaciones integrado",
"Transcripciones con highlights",
"Gráficos de sentimiento histórico",
"Recomendaciones de IA para próxima acción"
],
tech: ["React", "Chart.js", "Tailwind CSS"]
}
]
},
{
id: 6,
name: "FASE 6: Panel de Administración",
duration: "2-3 semanas",
priority: "MEDIO",
status: "pending",
components: [
{
name: "Dashboard Principal",
tasks: [
"Métricas en tiempo real",
"Llamadas activas (live monitoring)",
"Performance por vendedor",
"Conversión de ventas",
"Gráficos de sentimiento agregado",
"Alertas automáticas"
],
tech: ["React", "WebSockets", "Recharts", "Real-time updates"]
},
{
name: "Gestión de Vendedores",
tasks: [
"CRUD de usuarios vendedores",
"Asignación de leads",
"Metas y objetivos",
"Evaluación de desempeño con IA",
"Capacitación basada en análisis",
"Gamificación (rankings, badges)"
],
tech: ["REST API", "Role-based access control"]
},
{
name: "Reportes Avanzados",
tasks: [
"Reporte diario/semanal/mensual",
"Exportación a Excel/PDF",
"Análisis de palabras clave",
"Objeciones más comunes",
"Tasa de éxito por script",
"ROI por campaña"
],
tech: ["ExcelJS", "PDFKit", "Cron jobs"]
}
]
},
{
id: 7,
name: "FASE 7: ROM Android Personalizada",
duration: "3-4 semanas",
priority: "MEDIO",
status: "pending",
components: [
{
name: "Preparación de Dispositivos",
tasks: [
"Seleccionar modelo Android económico y masivo",
"Verificar bootloader desbloqueable",
"Buscar ROMs compatibles (LineageOS preferido)",
"Crear imagen base minimalista",
"Pre-instalar app de call center"
],
tech: ["LineageOS", "ADB", "Fastboot", "Custom recovery"]
},
{
name: "Optimizaciones",
tasks: [
"Eliminar todo bloatware",
"Optimizar para grabación de llamadas",
"Permisos pre-configurados",
"Modo kiosk (opcional para mayor control)",
"VPN corporativa pre-configurada",
"MDM para gestión remota"
],
tech: ["Android custom build", "MDM (MobileIron/Workspace ONE)"]
}
]
},
{
id: 8,
name: "FASE 8: Convertir a SaaS",
duration: "4-6 semanas",
priority: "BAJO (futuro)",
status: "pending",
components: [
{
name: "Multi-tenancy",
tasks: [
"Arquitectura multi-tenant en DB",
"Aislamiento de datos por empresa",
"Subdominios por cliente (empresa1.tucallcenter.com)",
"Billing automático",
"Panel de onboarding de nuevos clientes"
],
tech: ["PostgreSQL schemas", "Subdomain routing", "Stripe API"]
},
{
name: "Planes y Pricing",
tasks: [
"Plan Básico: X vendedores, Y llamadas/mes",
"Plan Pro: Más vendedores, llamadas ilimitadas",
"Plan Enterprise: White-label, soporte dedicado",
"Facturación automática mensual/anual",
"Trial de 14 días gratis"
],
tech: ["Stripe Subscriptions", "Usage-based billing"]
},
{
name: "Marketing y Ventas SaaS",
tasks: [
"Landing page optimizada",
"Demo automática",
"Video explicativo",
"Case studies",
"SEO y content marketing",
"Programa de afiliados"
],
tech: ["Next.js", "Vercel", "SEO tools"]
}
]
}
]
};

const togglePhase = (phaseId) => {
setExpandedPhases(prev => ({
...prev,
[phaseId]: !prev[phaseId]
}));
};

const getStatusIcon = (status) => {
switch(status) {
case 'completed': return
case 'in-progress': return
default: return
}
};

const getPriorityColor = (priority) => {
switch(priority) {
case 'CRÍTICO': return 'bg-red-500';
case 'ALTO': return 'bg-orange-500';
case 'MEDIO': return 'bg-yellow-500';
default: return 'bg-gray-500';
}
};

return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <div className="container mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span role="img" aria-label="robot">
              🤖
            </span>{' '}
            AI Call Center System
          </h1>
          <p className="text-xl text-gray-400">
            Roadmap Completo - De Infraestructura a SaaS
          </p>
          <div className="flex justify-center space-x-8 mt-4 text-gray-400">
            <p>
              <span role="img" aria-label="timer">
                ⏱️
              </span>{' '}
              Timeline Total: 19-29 semanas
            </p>
            <p>
              <span role="img" aria-label="money bag">
                💰
              </span>{' '}
              Inversión Est: $15K-$30K USD
            </p>
          </div>
        </div>

        <div className="flex space-x-8">
          <div className="w-2/3">
            {roadmap.phases.map((phase) => (
              <div key={phase.id} className="mb-4 bg-gray-800 rounded-lg">
                <div
                  className="p-4 cursor-pointer hover:bg-white/5 transition-colors flex justify-between items-center"
                  onClick={() => togglePhase(phase.id)}
                >
                  <div className="flex items-center">
                    {expandedPhases[phase.id] ? (
                      <ChevronDown className="w-5 h-5 mr-3" />
                    ) : (
                      <ChevronRight className="w-5 h-5 mr-3" />
                    )}
                    {getStatusIcon(phase.status)}
                    <h2 className="text-lg font-semibold">{phase.name}</h2>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-400">
                      {phase.duration}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-bold rounded-full text-white ${getPriorityColor(
                        phase.priority
                      )}`}
                    >
                      {phase.priority}
                    </span>
                  </div>
                </div>

                {expandedPhases[phase.id] && (
                  <div className="p-4 border-t border-gray-700">
                    {phase.components.map((component, idx) => (
                      <div key={idx} className="mb-6 p-4 bg-gray-700/50 rounded-md">
                        <h3 className="text-md font-bold text-cyan-400 mb-2">
                          {component.name}
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-300 mb-1">
                              Tareas:
                            </h4>
                            <ul className="list-disc list-inside text-sm text-gray-400">
                              {component.tasks.map((task, taskIdx) => (
                                <li key={taskIdx}>{task}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-300 mb-1">
                              Stack:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {component.tech.map((tech, techIdx) => (
                                <span
                                  key={techIdx}
                                  className="bg-gray-600 px-2 py-1 text-xs rounded"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="w-1/3 space-y-6">
            <div className="bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-bold mb-2">
                <span role="img" aria-label="laptop">
                  💻
                </span>{' '}
                Stack Tecnológico
              </h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Backend: Node.js, Python</li>
                <li>• Frontend: React, React Native</li>
                <li>• DB: PostgreSQL, MongoDB</li>
                <li>• IA: OpenAI, Whisper, Claude</li>
                <li>• PBX: Asterisk/FreePBX</li>
                <li>• Automation: N8N</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-bold mb-2">
                <span role="img" aria-label="target">
                  🎯
                </span>{' '}
                Objetivos Clave
              </h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Grabación 100% automática</li>
                <li>• Análisis IA en tiempo real</li>
                <li>• CRM con IA integrada</li>
                <li>• Móviles personalizados</li>
                <li>• Dashboard en vivo</li>
                <li>• Escalable a SaaS</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-bold mb-2">
                <span role="img" aria-label="bar chart">
                  📊
                </span>{' '}
                Métricas IA
              </h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Sentimiento de llamada</li>
                <li>• Score de calidad</li>
                <li>• Intención del cliente</li>
                <li>• Probabilidad de cierre</li>
                <li>• Objeciones detectadas</li>
                <li>• Recomendaciones auto</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallCenterRoadmap;
