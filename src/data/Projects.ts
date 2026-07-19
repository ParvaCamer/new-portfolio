export interface Project {
    name: string
    tagline: string
    description: string
    status: 'Live' | 'Beta' | 'In Dev' | 'Planned'
    platforms: string[]
    stores: {
        appStore?: string
        playStore?: string
        website?: string
    }
    pricing: 'Free' | 'Freemium' | 'Paid' | 'Subscription'
    color: string
    icon: string
    tags: string[]
}

import SpotlyLogo from '../assets/apps/spotly.jpg'

export const projectsData: Project[] = [
    {
        name: 'Spotly',
        tagline: 'Discover the cheapest bars near you, craft your perfect pub crawl, and share it with friends!',
        description: 'Spotly is a mobile app that helps you find bars around you and compare drink prices. Instantly see which bars offer the cheapest drinks nearby, whether it\'s a beer, cocktail, shooter, spirit or a glass of wine.',
        status: 'Live',
        platforms: ['Android', 'iOS', 'macOS'],
        stores: {
            appStore: 'https://apps.apple.com/us/app/spotly-drink-map/id6746403865',
            playStore: 'https://play.google.com/store/apps/details?id=app.nuea.Spotly',
            website: 'https://nuea.app/spotly/'
        },
        pricing: 'Free',
        color: '#3F51B5',
        icon: SpotlyLogo,
        tags: ['Kotlin', 'Firebase', 'Google Maps']
    },
    {
        name: 'Tethr',
        tagline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur urna magna, luctus et quam nec, lobortis aliquam nisl. Vivamus fermentum neque in lorem iaculis, nec porttitor sapien semper. Vestibulum auctor tellus et mi consectetur, sit amet lobortis diam mattis.',
        status: 'Planned',
        platforms: ['macOS'],
        stores: {
            appStore: 'https://apps.apple.com/us/app/spotly-drink-map/id6746403865'
        },
        pricing: 'Paid',
        color: '#1a9ab1',
        icon: SpotlyLogo,
        tags: ['macOS', 'SwiftUI']
    }
]