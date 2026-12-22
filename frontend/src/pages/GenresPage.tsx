import GenresPageLayout from '@/components/Genres/GenresPageLayout/GenresPageLayout'
import Text from '@/components/shared/Text'

const GenresPage = (): JSX.Element => {
  return (
    <div className="container">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <Text variant="h1">Genres</Text>
        <Text variant="paragraph" className="ml-auto text-right text-muted-foreground">
          Genres obtained from Skiley liked songs.
        </Text>
      </div>

      <GenresPageLayout />
    </div>
  )
}

export default GenresPage