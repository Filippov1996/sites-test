const date1 = new Date(2024,6,18,10,24);
const date2 = new Date(2024,6,19,14,47);

const todos =[
            {
                title:"Изучить React",
                description:"Да поскорее!",
                image:"https://yandex-images.clstorage.net/99loyQ380/e9230aFSH3v/BGH_hPiLMlftbFXr6kkj0AJ6UhvzUVYeSjADsA-AU6NUk50JXx0WLQUDNik-sSJil9D59u5d3A6Ji9YkQ07p69FkbJQoDqSDP6mHeOuLYtfQvQAb4pZCnI_21afKwoU1AcbGUoNVCvZP2ul1YCyyI5CV6O002R-X2wne-FjZeK4G4nVO_ND_XWU1UGkkRS9e1T1WFqbQjR6OahekzFVELBzUTxWAGww0AJxmsOEn-KHHHG6htYta0F5L13Ee2PUqSmgxSDTQ8N2k9Jiq7QsoXRI82dagUcyRiWte5cSRA65WlwrUTRwOvESeLbjp7XlqQV9t6_vMH1cRhpu52Jh8po-ktgs3FDOS7z9WK2SL6tWd8N_c65fEX44t3u8GXAApGdlIXACYifRN1uW-62V-KQtTpiD6wN2YEQzcMhDXvmzMoLwK_JU6k6K10u9lheNUkrtV1WvZTJyPr97qBh9EaR5cCRcJH4ozhxPrca5qOm_G0iBr8gQVWF-A1_wTUj1iR698TPCUcxegs9fvq0ZnFlC6EdLr2cQQyGVXZoIXhuccVouZSpZBukfcaDEmpnYthhooab-LWtPVixP7U5d_IkCmOsk-m_BcazWQLmKL4V6VONldZZ2LEg4tV2XGkEWgkBfP2AfcCfxPHKa37OaxaIOc4Wq1gpBWn4OZ8tvWN-nO57zMMhv52Kn52u0ojG-Wn3vWk6mfB56P4RNkxRHAoJCUBZFCl0H4QpeheGNlOCYCEKgj98weFdYPkbCb2XRiTS33gjdc-9atM1dr7QlmmtgzUFho0EvdR-5fp0fexihQGA8cSR_MewHVr_5uKjVgz1urKDaNH9gbwlXzH5Yw6Ihpu4TyVHFaZPOf5amFJldcPZET4xcCmY9lmKgEn43vXpCD2wHczHrBUOa9o-7_qUDSruhxj16QlYhdOJSTMOMA6HOO_Z3y1-1zWGtsQGAfkDESW2VQQ9ZJpNngyI",
                done:true,
                createdAt:date1.toLocaleDateString(),
                key:date1.getTime(),
                url:"link1"
            },
            {
                title:"Написать первое Rеасt-приложение",
                description:"Список запланированных дел",
                image:"https://i.imgur.com/3u7Kjlp.png",
                done:false,
                createdAt:date2.toLocaleDateString(),
                key:date2.getTime(),
                url:"link2"
            }
];

export default todos;