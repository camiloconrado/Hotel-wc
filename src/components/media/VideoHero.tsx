import React from "react"
import "@/styles/ui.css"
import videoFile from "@/assets/2406638-hd_1920_1080_24fps.mp4"
type Props = { src?: string; poster?: string; title?: string; subtitle?: string }
export function VideoHero({poster, title='Vacaciones de lujo te esperan', subtitle='Disfruta de nuestra piscina en el corazón del hotel y vive momentos de relax inolvidables.'}: Props){
    return (
        <section id="video" className="container" style={{display:'grid', gap: 12, paddingTop: 16}}>
            <h2 style={{margin:0}}>{title}</h2>
            <p style={{marginTop:0, color:'#fff'}}>{subtitle}</p>
            <video controls loop poster={poster} style={{width:'100%', borderRadius: 16, border:'1px solid #e5e7eb'}}>
                <source src={videoFile} type="video/mp4" />
                Tu navegador no soporta el elemento de video.
            </video>
        </section>
    )
}