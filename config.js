var config = {
    style: 'mapbox://styles/mapbox/streets-v12',//REMPLIR ICI AVEC VOTRE STYLE
    accessToken: 'YOUR_TOKEN',//REMPLIR ICI VOTRE TOKEN
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false,
    auto: false,
    title: 'Situation en Ukraine',//REMPLIR ICI
    subtitle: 'Depuis 2022....',//REMPLIR ICI
    byline: 'Par Nicolas Baudoux',//REMPLIR ICI
    footer: 'Source: source citations, etc.',//REMPLIR ICI
    chapters: [
        {
            id: 'bloc-1',//VOTRE PREMIER BLOC
            alignment: 'left',
            hidden: false,
            title: '',
            image: '',
            description: 'Voici l’Ukraine, en guerre depuis 2022.',//REMPLIR ICI
            location: {
                center: [29.35893, 48.14822],//VOUS POUVEZ CHANGER ICI
                zoom: 4.06,//VOUS POUVEZ CHANGER ICI
                pitch: 0,//VOUS POUVEZ CHANGER ICI
                bearing: 0//VOUS POUVEZ CHANGER ICI
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'bombardements',//VOUS POUVEZ CHANGER ICI
                     opacity: 0//VOUS POUVEZ CHANGER ICI
                 },
                {
                     layer: 'Ukraine_control_map_19nov',//VOUS POUVEZ CHANGER ICI
                     opacity: 0//VOUS POUVEZ CHANGER ICI
                 },
                {
                     layer: 'oleksandriia',//VOUS POUVEZ CHANGER ICI
                     opacity: 0//VOUS POUVEZ CHANGER ICI
                 }

            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'bloc-2',//VOTRE DEUXIEME BLOC
            alignment: 'left',
            hidden: false,
            title: '',
            image: '',
            description: 'Depuis plus de 3 ans, l’Ukraine est occupée par les Russes dans les territoires du Sud-Est.',
            location: {
                center: [29.35893, 48.14822],
                zoom: 5.06,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
               {
                     layer: 'Ukraine_control_map_19nov',
                     opacity: 1,
                     duration: 3000
                 }
            ],
            onChapterExit: [

            ]
        }, 
        {
            id: 'bloc-3',//VOTRE TROISIEME BLOC
            alignment: 'left',
            hidden: false,
            title: '',
            image: '',
            description: 'XXX',
            location: {
                center: [29.35893, 48.14822],
                zoom: 10.06,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [


            ],
            onChapterExit: []
        }, 
        {
            id: 'bloc-4',//VOTRE QUATRIEME BLOC
            alignment: 'left',
            hidden: false,
            title: '',
            image: '',
            description: 'XXX',
            location: {
                center: [29.35893, 48.14822],
                zoom: 10.06,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [


            ],
            onChapterExit: []
        }, {
            id: 'bloc-5',//VOTRE CINQUIEME BLOC
            alignment: 'left',
            hidden: false,
            title: '',
            image: '',
            description: 'XXX',
            location: {
                center: [29.35893, 48.14822],
                zoom: 10.06,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [

                
            ],
            onChapterExit: []
        }
       
    ]
};
