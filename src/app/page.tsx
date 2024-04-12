import HomepageContent from "@/app/content/HomepageContent";
import profileImg from "@/assets/images/profile.jpg";
import Image from "next/image";

export default function Home() {
  return (
    <div className="hero-body">
      <div className="container">
        <div className="columns is-vcentered">
          <div className="column is-5">
            <div className="is-flex is-justify-content-center">
              <Image
                className="image-frame"
                src={profileImg}
                alt="profile picture of Mike"
                width={384}
                height={576}
              />
            </div>
          </div>
          <HomepageContent />
        </div>
      </div>
    </div>
  );
}
