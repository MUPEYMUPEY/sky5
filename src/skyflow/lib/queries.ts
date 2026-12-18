import { queryOptions } from '@tanstack/react-query';
import { listScenarios, getScenario } from './flows.functions';
export const scenariosQuery = queryOptions({ queryKey: ['skyflow', 'scenarios'], queryFn: () => listScenarios() });
export const scenarioQuery = (id: string) => queryOptions({ queryKey: ['skyflow', 'scenario', id], queryFn: () => getScenario({ data: { id } }) });
