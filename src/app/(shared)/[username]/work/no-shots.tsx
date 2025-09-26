import Image from 'next/image'

import CameraImage from '@/app/(shared)/[username]/work/camera.svg'

const NoShots = () => (
  <div className="text-center">
    <Image
      src={CameraImage}
      alt="Camera"
      width={256}
      height={256}
      className="mx-auto"
    />
    <h3 className="mt-2 text-sm font-semibold text-foreground">No shots :(</h3>
    <p className="mt-1 text-sm text-muted-foreground">
      It seems that no shots have been uploaded yet. Check back soon!
    </p>
  </div>
)

export default NoShots
