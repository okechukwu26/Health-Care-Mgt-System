import { eventBus } from '../../shared/kernel/eventBus';
import { generateInvoiceForEncounter } from './application/generateInvoiceForEncounter.usecase';

// Finance subscribes to events other modules emit — consultation never
// imports anything from finance, so this is the only place the two
// modules are coupled, and it's a one-way, explicit coupling.
eventBus.on('encounter.closed', generateInvoiceForEncounter);

export {}; // side-effect module — imported once at startup for its subscriptions
