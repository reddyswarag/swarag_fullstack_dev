import EventEmitter from 'node:events'
import {createAlert} from '../utils/createAlert.js'

const eventEmitter = new EventEmitter()

eventEmitter.on('sightingEvents', createAlert)


export {eventEmitter}