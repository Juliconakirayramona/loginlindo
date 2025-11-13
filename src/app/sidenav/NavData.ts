import { RouterLink } from '@angular/router';
import { INavBarData } from './helper'
export const navBarData: INavBarData[] = [
    {
        routerLink: '/dashboard',
        icon: 'fal fa-home',
        label: 'Dashboard',

    },
    {
        routerLink: 'estudiante',
        icon: 'fal fa-user-graduate',
        label: 'Estudiantes',
        items: [
            {
                routerLink: 'estudiante/agregar',
                label: 'Agregar',
            },
            {
                routerLink: 'estudiante/obtener',
                label: 'Obtener',

            },
            {
                routerLink: 'estudiante/eliminar',
                label: 'Eliminar',

            },
            {   
                routerLink: 'estudiante/buscar',
                label : 'Buscar',
                items :[
                    {
                    routerLink: 'estudiante/actualizar',
                    label: 'Actualizar',
                    items : [{
                        routerLink: 'estudiante/actualizarid',
                        label: 'Actualizar por ID',
                    },
                    {
                        routerLink: 'estudiante/actualizarnombre',
                        label: 'Actualizar por nombre',
                    }
                    ]
                    }

                ]
            }

        ]

    },
    {
        routerLink: 'materias',
        icon: 'fal fa-chalkboard-teacher',
        label: 'Materias',
        items: [
            {
                routerLink: 'materias/agregar',
                label: 'Agregar'
            },
            {
                routerLink: 'materias/obtener',
                label: 'Obtener'
            },
            {
                routerLink: 'materias/eliminar',
                label: 'Eliminar'
            },
            {
                routerLink: 'materias/buscar',
                label: 'Buscar'
            }

        ]

    },
    {
        routerLink: 'promedio',
        icon: 'fal fa-percent',
        label: 'Promedio',

    },
];