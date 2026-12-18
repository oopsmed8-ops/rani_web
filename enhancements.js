/* Rani Hna Web v2: brand theme, language selector and persistent preferences */
(()=>{
 const LANG_KEY='rh_language',THEME_KEY='rh_theme';
 let lang=localStorage.getItem(LANG_KEY)||'ar';
 let theme=localStorage.getItem(THEME_KEY)||'light';
 const dict={
 'القائمة الرئيسية':['Main menu','Menu principal'],'حسابك':['Your account','Votre compte'],'الرئيسية':['Home','Accueil'],
 'المنتجات':['Products','Produits'],'المتاجر والشركات':['Stores & companies','Magasins et entreprises'],'الصيانة':['Repair','Réparation'],
 'فليكسي / تعبئة':['Mobile top-up','Recharge mobile'],'التقسيط':['Installments','Paiement échelonné'],'التوصيل':['Delivery','Livraison'],
 'الدفع':['Payments','Paiements'],'طلباتي':['My orders','Mes commandes'],'المفضلة':['Wishlist','Favoris'],'الملف الشخصي':['Profile','Profil'],
 'كل خدماتك في مكان واحد':['All your services in one place','Tous vos services au même endroit'],
 'تسوق، اطلب، وتابع خدماتك بسهولة.':['Shop, order and track your services easily.','Achetez, commandez et suivez vos services facilement.'],
 'ابحث عن منتج أو خدمة...':['Search for a product or service...','Rechercher un produit ou un service...'],
 'دخول / حسابي':['Sign in / My account','Connexion / Mon compte'],'حسابي':['My account','Mon compte'],
 'كل ما تحتاجه،':['Everything you need,','Tout ce dont vous avez besoin,'],'أقرب مما تتخيل.':['closer than you think.','à portée de main.'],
 'منصتك المتكاملة':['Your all-in-one platform','Votre plateforme tout-en-un'],
 'تسوق منتجاتك، اطلب خدمات الصيانة والتوصيل، وتابع جميع طلباتك من مكان واحد.':['Shop products, request repair and delivery, and track orders in one place.','Achetez, demandez une réparation ou une livraison et suivez vos commandes au même endroit.'],
 'اكتشف المنتجات':['Explore products','Découvrir les produits'],'خدماتنا':['Our services','Nos services'],
 'الصيانة والإصلاح':['Repair & maintenance','Réparation et maintenance'],'اطلب صيانة جهازك وتابع حالة الطلب.':['Request device repair and track its progress.','Demandez la réparation de votre appareil et suivez son avancement.'],
 'فليكسي وتعبئة الرصيد':['Mobile top-up','Recharge mobile'],'أرسل طلب التعبئة بسهولة.':['Request a top-up easily.','Demandez une recharge facilement.'],
 'الشراء بالتقسيط':['Buy in installments','Achat en plusieurs fois'],'اختر الخطة المناسبة لك.':['Choose the plan that suits you.','Choisissez la formule qui vous convient.'],
 'اطلب خدمة التوصيل وتابعها.':['Request and track a delivery.','Demandez et suivez une livraison.'],
 'منتجات مختارة':['Featured products','Produits sélectionnés'],'عرض جميع المنتجات ←':['View all products →','Voir tous les produits →'],
 'منتجات متاحة':['Available products','Produits disponibles'],'متاحة':['Available','Disponible'],'خدمات الصيانة':['Repair services','Services de réparation'],
 'سريع':['Fast','Rapide'],'خدمات التعبئة':['Top-up services','Services de recharge'],'آمن':['Secure','Sécurisé'],'متابعة الطلبات':['Order tracking','Suivi des commandes'],
 'تصفح المنتجات المتاحة واختر ما يناسبك.':['Browse available products and choose what suits you.','Parcourez les produits disponibles et choisissez ce qui vous convient.'],
 'ابحث عن منتج...':['Search products...','Rechercher un produit...'],'الترتيب الافتراضي':['Default sorting','Tri par défaut'],
 'السعر: الأقل أولاً':['Price: low to high','Prix : croissant'],'السعر: الأعلى أولاً':['Price: high to low','Prix : décroissant'],
 'منتج':['Product','Produit'],'أضف للسلة':['Add to cart','Ajouter au panier'],'أضف إلى السلة':['Add to cart','Ajouter au panier'],
 'تفاصيل المنتج':['Product details','Détails du produit'],'الكمية':['Quantity','Quantité'],'المخزون:':['Stock:','Stock :'],
 'سلة المشتريات':['Shopping cart','Panier'],'راجع منتجاتك قبل إتمام الطلب.':['Review your items before checkout.','Vérifiez vos articles avant de valider.'],
 'سلتك فارغة':['Your cart is empty','Votre panier est vide'],'أضف بعض المنتجات لتظهر هنا.':['Add products to see them here.','Ajoutez des produits pour les voir ici.'],
 'تصفح المنتجات':['Browse products','Parcourir les produits'],'ملخص الطلب':['Order summary','Récapitulatif'],'عدد المنتجات':['Number of items','Nombre d’articles'],
 'الإجمالي':['Total','Total'],'متابعة إلى إتمام الطلب':['Proceed to checkout','Passer à la commande'],'حذف':['Remove','Supprimer'],
 'إتمام الطلب':['Checkout','Validation de la commande'],'أدخل عنوانك ومعلومات التوصيل لإرسال الطلب.':['Enter your address and delivery details to place the order.','Saisissez votre adresse et les détails de livraison pour envoyer la commande.'],
 'عنوان التوصيل':['Delivery address','Adresse de livraison'],'نوع الطلب':['Order type','Type de commande'],'شراء منتجات':['Product purchase','Achat de produits'],
 'ملاحظات (اختياري)':['Notes (optional)','Remarques (facultatif)'],'ملاحظات إضافية':['Additional notes','Remarques supplémentaires'],
 'تأكد من صحة عنوان التوصيل ورقم هاتف حسابك قبل إرسال الطلب.':['Check your delivery address and account phone number before submitting.','Vérifiez votre adresse de livraison et votre numéro de téléphone avant l’envoi.'],
 'تأكيد وإرسال الطلب':['Confirm and submit order','Confirmer et envoyer'],'تابع حالة جميع طلباتك وخدماتك.':['Track all your orders and services.','Suivez toutes vos commandes et services.'],
 'رقم الطلب':['Order number','N° de commande'],'النوع':['Type','Type'],'التاريخ':['Date','Date'],'الحالة':['Status','Statut'],
 'لا توجد طلبات حتى الآن.':['No orders yet.','Aucune commande pour le moment.'],'اختر خدمة الصيانة المناسبة وأرسل طلبك.':['Choose a repair service and submit your request.','Choisissez un service de réparation et envoyez votre demande.'],
 'لا توجد خدمات متاحة':['No services available','Aucun service disponible'],'يرجى المحاولة لاحقاً.':['Please try again later.','Veuillez réessayer plus tard.'],
 'حسب التشخيص':['After diagnosis','Après diagnostic'],'اطلب الخدمة':['Request service','Demander le service'],
 'خدمة التوصيل':['Delivery service','Service de livraison'],'أرسل طلب تعبئة رصيدك وسنتولى متابعته.':['Submit your top-up request and we will follow it.','Envoyez votre demande de recharge et nous en assurerons le suivi.'],
 'طلب الشراء بالتقسيط':['Installment request','Demande de paiement échelonné'],'قدّم طلب تقسيط مع تفاصيل المنتج والخطة المطلوبة.':['Submit an installment request with product and plan details.','Soumettez une demande avec les détails du produit et du plan.'],
 'ملاحظات':['Notes','Remarques'],'إرسال الطلب':['Submit request','Envoyer la demande'],
 'تعرّف على المتاجر والشركات المسجلة في المنصة.':['Discover stores and companies on the platform.','Découvrez les magasins et entreprises inscrits sur la plateforme.'],
 'لا توجد متاجر ظاهرة':['No stores to display','Aucun magasin à afficher'],'الإشعارات':['Notifications','Notifications'],
 'آخر التنبيهات والتحديثات المتعلقة بحسابك.':['Your latest alerts and account updates.','Vos dernières alertes et mises à jour.'],
 'تحديد الكل كمقروء':['Mark all as read','Tout marquer comme lu'],'لا توجد إشعارات':['No notifications','Aucune notification'],
 'المنتجات التي احتفظت بها.':['Products you saved.','Les produits que vous avez enregistrés.'],'قائمة المفضلة فارغة':['Your wishlist is empty','Votre liste de favoris est vide'],
 'أضف المنتجات التي تعجبك.':['Save products you like.','Ajoutez les produits qui vous plaisent.'],
 'إدارة معلومات حسابك.':['Manage your account information.','Gérez les informations de votre compte.'],'تسجيل الخروج':['Sign out','Déconnexion'],
 'الاسم':['Name','Nom'],'رقم الهاتف':['Phone number','Téléphone'],'البريد الإلكتروني':['Email','E-mail'],'العنوان':['Address','Adresse'],
 'نبذة':['About','À propos'],'حفظ التغييرات':['Save changes','Enregistrer les modifications'],
 'مرحباً بعودتك':['Welcome back','Heureux de vous revoir'],'سجّل الدخول لمتابعة خدماتك وطلباتك.':['Sign in to follow your services and orders.','Connectez-vous pour suivre vos services et commandes.'],
 'تسجيل الدخول':['Sign in','Connexion'],'إنشاء حساب':['Create account','Créer un compte'],'كلمة المرور':['Password','Mot de passe'],
 'الاسم الكامل':['Full name','Nom complet'],'نوع الحساب':['Account type','Type de compte'],'عميل':['Customer','Client'],'شركة':['Company','Entreprise'],
 'جارٍ التحميل...':['Loading...','Chargement...'],'حدث خطأ أثناء تحميل الصفحة':['An error occurred while loading the page','Une erreur est survenue lors du chargement'],
 'لا توجد منتجات حالياً':['No products available','Aucun produit disponible'],'ستظهر المنتجات هنا عند توفرها.':['Products will appear here when available.','Les produits apparaîtront ici lorsqu’ils seront disponibles.'],
 'لم يتم العثور على منتجات متاحة حالياً.':['No products found.','Aucun produit disponible trouvé.'],'لا توجد نتائج':['No results','Aucun résultat'],
 'جرّب عبارة بحث أخرى.':['Try another search.','Essayez une autre recherche.'],'لا توجد حسابات دفع':['No payment accounts','Aucun compte de paiement'],
 'إرسال طلب دفع':['Submit payment request','Envoyer une demande de paiement'],'الغرض':['Purpose','Motif'],'المبلغ (دج)':['Amount (DZD)','Montant (DZD)'],
 'طريقة الدفع':['Payment method','Mode de paiement'],'رقم مرجعي للتحويل':['Transfer reference','Référence du virement'],
 'رابط إيصال التحويل (إن توفر)':['Receipt link (if available)','Lien du reçu (si disponible)'],
 'خدماتنا':['Our services','Nos services'],'لا توجد منتجات':['No products','Aucun produit'],
 'لا توجد طلبات نشطة':['No active orders','Aucune commande active'],'قيد المراجعة':['Under review','En cours de vérification'],
 'إلغاء':['Cancel','Annuler'],'تم إرسال طلبك بنجاح':['Your request was submitted successfully','Votre demande a été envoyée avec succès'],
 'تعذر الاتصال بالخادم':['Could not connect to the server','Impossible de joindre le serveur'],
 'تعذر تنفيذ العملية':['Could not complete the operation','Impossible d’effectuer cette opération'],
 'فليكسي / تعبئة الرصيد':['Mobile top-up','Recharge mobile'],'رقم الهاتف':['Phone number','Téléphone'],
 'المبلغ':['Amount','Montant'],'الولاية، البلدية، العنوان بالتفصيل':['State, municipality, detailed address','Wilaya, commune, adresse détaillée'],
 'معلومات إضافية':['Additional information','Informations complémentaires'],
 'رقم الطلب':['Order number','N° de commande'],'لا توجد طلبات حتى الآن.':['No orders yet.','Aucune commande pour le moment.'],
 'حالة الطلب':['Order status','État de la commande'],'معلومات الحساب':['Account information','Informations du compte'],
 'الدفعة الأولى':['Down payment','Premier versement'],'مدة التقسيط':['Installment period','Durée du paiement'],'أشهر':['months','mois'],
 'اسم المنتج':['Product name','Nom du produit'],'السعر':['Price','Prix'],'ملاحظات إضافية':['Additional notes','Remarques supplémentaires'],
 'حسابات الدفع':['Payment accounts','Comptes de paiement'],'بريدي موب':['BaridiMob','BaridiMob'],'تحويل بنكي':['Bank transfer','Virement bancaire'],
 'طلب / فاتورة':['Order / invoice','Commande / facture'],'شحن رصيد':['Wallet top-up','Recharge du solde'],
 'أخرى':['Other','Autre'],'حفظ عنوان الخادم':['Save server address','Enregistrer l’adresse du serveur'],
 'اختبار الاتصال':['Test connection','Tester la connexion'],'عنوان الخادم':['Server address','Adresse du serveur']
 };
 const translate=s=>lang==='ar'?s:(dict[s]||[s,s])[lang==='en'?0:1];
 function visit(node){
  if(node.nodeType===Node.TEXT_NODE){let raw=node.nodeValue.trim();if(raw){let v=translate(raw);if(v!==raw)node.nodeValue=node.nodeValue.replace(raw,v)}}
  else if(node.nodeType===Node.ELEMENT_NODE){['placeholder','title','aria-label'].forEach(a=>{if(node.hasAttribute(a)){let v=node.getAttribute(a),t=translate(v);if(v!==t)node.setAttribute(a,t)}})}
 }
 function translatePage(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.body.classList.toggle('ltr',lang!=='ar');
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
  while((n=walk.nextNode()))visit(n);
  const sel=document.getElementById('languageSelect');if(sel)sel.value=lang;
 }
 function themePage(){
  document.documentElement.dataset.theme=theme;
  const b=document.getElementById('themeToggle');if(b){b.textContent=theme==='dark'?'☀':'☾';b.title=theme==='dark'?'Light mode':'Dark mode'}
 }
 function init(){
  const sel=document.getElementById('languageSelect'),btn=document.getElementById('themeToggle');
  if(sel)sel.addEventListener('change',()=>{lang=sel.value;localStorage.setItem(LANG_KEY,lang);location.reload()});
  if(btn)btn.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';localStorage.setItem(THEME_KEY,theme);themePage()});
  themePage();translatePage();
  const target=document.getElementById('view')||document.body;
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE||n.nodeType===Node.ELEMENT_NODE){visit(n);if(n.nodeType===Node.ELEMENT_NODE){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let x;while((x=w.nextNode()))visit(x)}}}))).observe(target,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();