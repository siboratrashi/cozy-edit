const affiliateUrl =
  "https://www.amazon.com/b?node=120697190011&linkCode=ll2&tag=siboratrashi1-20&linkId=f695d54bbd5594526abc4a2dcbaa01ba&language=en_US&ref_=as_li_ss_tl";

document.querySelectorAll(".affiliate-link").forEach((link) => {
  link.href = affiliateUrl;
});
