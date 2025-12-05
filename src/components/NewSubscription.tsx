import MoneyImage from '@images/money.png';

function NewSubscription() {
    return (
    <>
      <h1 className='text-center text-4xl mt-10'>Merci d'avoir renouvellé votre abonnement</h1>
      <div className='mt-10 mr-30 ml-30 text-justify'>
           <p>Vous serez très très rapidement débité d'un montant de 24.99€ mensuellement pour le renouvellement de votre abonnement à "Newsletter conseil investissement crypto - randement garanti - edition Gold Special Buisnessman".
              Nous vous remercions pour votre confiance et restons à votre disposition pour toute question relative à votre abonnement ou à nos services. Hésitez néanmoins à nous contacter via notre service client pour toute assistance supplémentaire.
              Si la démarche que vous avez suivi n'est pas conforme à vos attentes, nous vous invitons à consulter nos conditions générales d'utilisation et notre politique de confidentialité disponibles sur notre site web.
              Merci pour la confiance que vous nous accordez les yeux fermés (du moins on l'espère !).
           </p>
           <div className="flex justify-center mt-6">
             <img src={MoneyImage} className="w-180 h-auto" />
           </div>
      </div>
    </>
  )
}

export default NewSubscription;