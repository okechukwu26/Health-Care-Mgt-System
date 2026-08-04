// Public surface of the patient module. Anything not exported here
// (entities, repositories, use-case internals) is invisible to other modules.
export { patientRoutes } from './patient.routes';
export type { Patient } from './domain/patient.entity';
