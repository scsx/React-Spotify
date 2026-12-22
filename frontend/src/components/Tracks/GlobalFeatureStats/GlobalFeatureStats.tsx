import { useEffect, useState } from 'react'

import { TSkileyLikedSong } from '@/types/SkileyTrack'
import {
  AUDIO_FEATURES,
  AUDIO_FEATURE_KEYS,
} from '@/components/Tracks/TrackPage/TrackAudioFeatures/audioFeatures'

import FeatureStatsTopsTrack from '@/components/Tracks/GlobalFeatureStats/GlobalFeatureStatsTrack'
import Text from '@/components/shared/Text'

import { getLocalSkileyTracks } from '@/services/skiley/getLocalSkileyTracks'

type TGlobalFeatureStats = {
  [key: string]: {
    top: TSkileyLikedSong[]
    bottom: TSkileyLikedSong[]
  }
}

const GlobalFeatureStats = () => {
  const [tops, setTops] = useState<TGlobalFeatureStats>({})

  const features = [
    ...AUDIO_FEATURE_KEYS.filter((key) => key !== 'trackPopularity').map((key) => ({
      key,
      name: AUDIO_FEATURES[key].label,
      unit: AUDIO_FEATURES[key].unit
        ? ` ${AUDIO_FEATURES[key].unit}`
        : '%',
      isPercentage: !AUDIO_FEATURES[key].unit,
    })),
    { key: 'trackFeatureTimeSignature', name: 'Time Signature', unit: '/ 4', isPercentage: false },
  ]

  useEffect(() => {
    const fetchData = async () => {
      const json = await getLocalSkileyTracks()

      const result: TGlobalFeatureStats = {}

      features.forEach(({ key }) => {
        const sorted = [...json].sort((a, b) => {
          const valA = a[key as keyof TSkileyLikedSong] as number
          const valB = b[key as keyof TSkileyLikedSong] as number
          return valB - valA
        })

        const top = sorted.slice(0, 10)

        let bottom = sorted.slice(-10)
        if (key === 'trackFeatureTempo' || key === 'trackFeatureTimeSignature') {
          bottom = sorted.filter((t) => (t[key as keyof TSkileyLikedSong] as number) > 0).slice(-10)
        }

        result[key] = { top, bottom }
      })

      setTops(result)
    }

    fetchData()
  }, [])

  return (
    <div className="pt-8">
      {features.map((f) => (
        <div key={f.key} className="flex items-start mb-20">
          <div className="w-2/5 pt-8">
            {tops[f.key]?.top.map((track) => (
              <FeatureStatsTopsTrack
                key={track.trackUri}
                track={track}
                value={track[f.key as keyof TSkileyLikedSong] as number}
                unit={f.unit}
                isPercentage={f.isPercentage}
              />
            ))}
          </div>
          <div className="w-1/5 text-center">
            <Text variant="h6" as="h4">
              + {f.name} -
            </Text>
          </div>
          <div className="w-2/5 pt-8 text-right">
            {tops[f.key]?.bottom.map((track) => (
              <FeatureStatsTopsTrack
                key={track.trackUri}
                track={track}
                value={track[f.key as keyof TSkileyLikedSong] as number}
                unit={f.unit}
                isPercentage={f.isPercentage}
                alignRight
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default GlobalFeatureStats
