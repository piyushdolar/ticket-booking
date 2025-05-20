import { defineStore } from 'pinia'

export const useTicketsStore = defineStore('tickets', {
	state: () => ({
		tickets: [
            {
                id: 3,
                type: 'train',
                from: 'Vientiane',
                to: 'Luang Prabang',
                date: '2025-06-01',
                price: 20.0,
                seat: 'C3-10',
                passenger: 'Somsanith Phommasane'
            },
            {
                id: 4,
                type: 'bus',
                from: 'Pakse',
                to: 'Savannakhet',
                date: '2025-06-02',
                price: 15.0,
                seat: 'D1-07',
                passenger: 'Khamla Inthavong'
            },
            {
                id: 5,
                type: 'train',
                from: 'Vang Vieng',
                to: 'Vientiane',
                date: '2025-06-03',
                price: 18.0,
                seat: 'A2-03',
                passenger: 'Noy Chanthavong'
            },
            {
                id: 6,
                type: 'bus',
                from: 'Luang Prabang',
                to: 'Vang Vieng',
                date: '2025-06-04',
                price: 12.0,
                seat: 'B3-11',
                passenger: 'Sengdao Phanouvong'
            }
		]
	}),
	actions: {
		searchTickets(_type: string, _from: string, _to: string, _date: string) {
			// TODO: Implement search logic
		},
		fetchTickets() {
			// TODO: Implement fetch logic
		}
	}
})
