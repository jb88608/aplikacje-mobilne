import {
  IonActionSheet,
  IonCol, IonContent, IonFab, IonFabButton, IonGrid,
  IonHeader, IonIcon, IonPage, IonRow, IonTitle,
  IonToolbar,
} from '@ionic/react';
import { camera } from 'ionicons/icons';
import { useState } from 'react';
import { usePhotoGallery, type UserPhoto } from '../hooks/usePhotoGallery';
import './Tab2.css';

const Tab2: React.FC = () => {
  const { photos, takePhoto, deletePhoto } = usePhotoGallery();

  const [showActionSheet, setShowActionSheet] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<UserPhoto | null>(null);
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Galeria</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Galeria</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonGrid>
          <IonRow>
            {photos.map((photo) => (
                <IonCol size="6" key={photo.filepath}>
                    <img
                        src={photo.webviewPath}
                        alt=""
                        loading="lazy"
                        onClick={() => {
                            setSelectedPhoto(photo);
                            setShowActionSheet(true);
                        }}
                    />

                    {photo.lat !== undefined && photo.lon !== undefined && (
                        <p className="opis">
                            <a
                                href={`https://www.openstreetmap.org/?mlat=${photo.lat}&mlon=${photo.lon}#map=15/${photo.lat}/${photo.lon}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {photo.lat.toFixed(4)}, {photo.lon.toFixed(4)}
                            </a>

                            {photo.temp !== undefined && ` · ${photo.temp} °C`}
                        </p>
                    )}
                </IonCol>
            ))}
          </IonRow>
        </IonGrid>
        
        <IonActionSheet
          isOpen={showActionSheet}
          header="Opcje zdjęcia"
          buttons={[
              {
                  text: 'Usuń',
                  role: 'destructive',
                  handler: () => {
                      if (selectedPhoto) {
                          void deletePhoto(selectedPhoto);
                      }
                  }
              },
              {
                  text: 'Anuluj',
                  role: 'cancel'
              }
          ]}
          onDidDismiss={() => {
              setShowActionSheet(false);
              setSelectedPhoto(null);
          }}
        />

        <IonFab vertical="bottom" horizontal="center" slot="fixed">
          <IonFabButton onClick={() => takePhoto()}>
            <IonIcon icon={camera} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};
export default Tab2;