/* ===========================================================
   Посевные демо-данные B2B-портала СК «Инсайт».
   Загружаются в localStorage при первом заходе (см. app.js: IC.init()).
   =========================================================== */
const IC_SEED = {

  users: [
    { id:'agent-1', role:'agent', agentType:'FL', name:'Смирнов Алексей Петрович', ikp:'100234', phone:'+7 916 000-11-22', email:'smirnov.agent@mail.ru', curatorId:'cur-1', hasKKT:false, pep:true, initials:'СА' },
    { id:'agent-2', role:'agent', agentType:'IP', name:'ИП Ковалёва Наталья Сергеевна', ikp:'100511', phone:'+7 903 222-44-56', email:'kovaleva.ip@mail.ru', curatorId:'cur-1', hasKKT:true, pep:true, initials:'КН' },
    { id:'agent-3', role:'agent', agentType:'UL', name:'ООО «АвтоСтрахПлюс»', ikp:'200087', phone:'+7 495 700-10-20', email:'office@autostrahplus.ru', curatorId:'cur-1', hasKKT:true, pep:false, initials:'АП' },
    { id:'cur-1', role:'curator', name:'Волкова Марина Сергеевна', position:'Куратор агентской сети', phone:'+7 495 800-01-02', email:'volkova@insightins.ru', initials:'ВМ' },
  ],

  // Продавец 1 = текущий агент; поле agentId используется для фильтрации видимости
  clients: [
    { id:'cl-1', kind:'FL', name:'Петров Игорь Николаевич', birth:'1985-04-12', passport:'45 12 665521', phone:'+7 917 123-45-67', email:'petrov.in@example.com', addr:'г. Москва, ул. Ленина, д. 14, кв. 56' },
    { id:'cl-2', kind:'FL', name:'Ерёмина Ольга Владимировна', birth:'1990-09-03', passport:'46 08 112233', phone:'+7 926 555-66-77', email:'eremina.ov@example.com', addr:'г. Москва, Мичуринский пр-т, д. 8, кв. 21' },
    { id:'cl-3', kind:'FL', name:'Ковальчук Дмитрий Александрович', birth:'1978-01-27', passport:'45 03 998877', phone:'+7 903 777-88-99', email:'kovalchuk.da@example.com', addr:'Московская обл., г. Химки, ул. Мира, д. 3' },
    { id:'cl-4', kind:'UL', name:'ООО «Терра Логистик»', inn:'7712345678', ogrn:'1157746112233', phone:'+7 495 111-22-33', email:'info@terralog.ru', addr:'г. Москва, Дербеневская наб., д. 7, стр. 22' },
    { id:'cl-5', kind:'FL', name:'Мельникова Анастасия Игоревна', birth:'1995-11-19', passport:'46 15 445566', phone:'+7 910 234-56-78', email:'melnikova.ai@example.com', addr:'г. Москва, Открытое шоссе, д. 24' },
    { id:'cl-6', kind:'FL', name:'Быков Сергей Валерьевич', birth:'1982-06-30', passport:'45 09 665511', phone:'+7 926 888-11-22', email:'bykov.sv@example.com', addr:'г. Москва, ул. Профсоюзная, д. 100' },
  ],

  vehicles: [
    { id:'v-1', mark:'Kia', model:'Rio', year:2020, vin:'XWEPH812BM0001234', plate:'А123БВ777', power:123, color:'белый', mileage:38000 },
    { id:'v-2', mark:'Hyundai', model:'Solaris', year:2019, vin:'Z94K241BAKR012233', plate:'В456ТК777', power:123, color:'серый', mileage:52000 },
    { id:'v-3', mark:'Toyota', model:'Camry', year:2022, vin:'JTNBE46K403123456', plate:'Е777КХ199', power:181, color:'чёрный', mileage:15000 },
    { id:'v-4', mark:'Lada', model:'Vesta', year:2021, vin:'XTAGFL110M0556677', plate:'Р222НО750', power:106, color:'синий', mileage:29000 },
    { id:'v-5', mark:'Volkswagen', model:'Polo', year:2018, vin:'XW8ZZZ61ZJG012456', plate:'М777АА777', power:110, color:'красный', mileage:71000 },
    { id:'v-6', mark:'Газель', model:'Next', year:2020, vin:'X96A32B34L0778899', plate:'У333ОР777', power:149, color:'белый', mileage:64000 },
  ],

  commissionSchedule: [
    { product:'ОСАГО ФЛ', kv:10, terms:'Стандартные условия' },
    { product:'ОСАГО ЮЛ', kv:8, terms:'Стандартные условия' },
    { product:'КАСКО Моторс V2', kv:15, terms:'При онлайн-оплате премии — +2%' },
    { product:'КАСКО 100 за 50', kv:12, terms:'Франшиза 50 000 ₽' },
    { product:'Зелёная карта', kv:6, terms:'Мультидрайв' },
  ],

  additionalAgreements: [
    { id:'ds-1', number:'ДС-014/2026', title:'Изменение размера КВ по продукту КАСКО Моторс V2', date:'2026-06-18', method:'esign', status:'to_sign', agentId:'agent-1' },
    { id:'ds-2', number:'ДС-015/2026', title:'Включение продукта «Зелёная карта V2» в перечень АД', date:'2026-06-25', method:'esign', status:'to_sign', agentId:'agent-1' },
    { id:'ds-3', number:'ДС-009/2026', title:'Актуализация реквизитов Агента', date:'2026-05-02', method:'esign', status:'signed', agentId:'agent-1', signedAt:'2026-05-03' },
    { id:'ds-4', number:'ДС-011/2026', title:'Продление срока действия Агентского договора', date:'2026-06-10', method:'manual', status:'to_sign_manual', agentId:'agent-2' },
  ],

  // contracts: продукты OSAGO_FL, OSAGO_UL, KASKO. lifecycle: draft -> calc -> rsa_check -> rsa_ok -> await_pay -> paid -> active -> (overdue) -> expired/terminated
  contracts: [
    { id:'c-1001', number:'ОСАГО 0011223344', product:'OSAGO_FL', agentId:'agent-1', clientId:'cl-1', vehicleId:'v-1', status:'active', startDate:'2026-05-10', endDate:'2027-05-09', premium:8420, paid:true, paymentType:'card_site', createdAt:'2026-05-10' },
    { id:'c-1002', number:'ОСАГО 0011223399', product:'OSAGO_FL', agentId:'agent-1', clientId:'cl-2', vehicleId:'v-2', status:'active', startDate:'2026-04-22', endDate:'2027-04-21', premium:7960, paid:true, paymentType:'cashin_client', createdAt:'2026-04-22' },
    { id:'c-1003', number:'КАСКО-2026-3301', product:'KASKO', agentId:'agent-1', clientId:'cl-3', vehicleId:'v-3', status:'active', startDate:'2026-03-01', endDate:'2027-02-28', premium:96500, paid:true, paymentType:'card_b2b', createdAt:'2026-03-01', risks:['damage_theft','glass'] },
    { id:'c-1004', number:'ОСАГО 0011225500', product:'OSAGO_UL', agentId:'agent-1', clientId:'cl-4', vehicleId:'v-6', status:'awaiting_payment', startDate:'2026-07-05', endDate:'2027-07-04', premium:14300, paid:false, paymentType:'cashless_agent', createdAt:'2026-06-30' },
    { id:'c-1005', number:'КАСКО-2026-3355', product:'KASKO', agentId:'agent-1', clientId:'cl-5', vehicleId:'v-5', status:'overdue', startDate:'2026-05-15', endDate:'2027-05-14', premium:54200, paid:false, paymentType:'cash_to_agent', createdAt:'2026-05-15', dueDate:'2026-05-25', risks:['damage_theft'] },
    { id:'c-1006', number:'ОСАГО 0011229981', product:'OSAGO_FL', agentId:'agent-2', clientId:'cl-6', vehicleId:'v-4', status:'active', startDate:'2026-06-01', endDate:'2027-05-31', premium:9100, paid:true, paymentType:'cashin_client', createdAt:'2026-06-01' },
    { id:'c-1007', number:'ОСАГО 0011230040', product:'OSAGO_FL', agentId:'agent-3', clientId:'cl-1', vehicleId:'v-1', status:'active', startDate:'2026-06-15', endDate:'2027-06-14', premium:8300, paid:true, paymentType:'cashless_agent', createdAt:'2026-06-15' },
  ],

  agentReports: [
    {
      id:'oa-201', number:'035108ОА/16', agentId:'agent-1', period:'01.06.2026 – 15.06.2026',
      createdAt:'2026-06-16', dueDate:'2026-06-23',
      status:'to_sign_esign', contractIds:['c-1001','c-1002','c-1003'], remark:null,
    },
    {
      id:'oa-202', number:'035108ОА/14', agentId:'agent-1', period:'16.05.2026 – 31.05.2026',
      createdAt:'2026-06-01', dueDate:'2026-06-08',
      status:'posted', contractIds:['c-1004','c-1005'], remark:null,
    },
    {
      id:'oa-203', number:'035108ОА/12', agentId:'agent-1', period:'01.05.2026 – 15.05.2026',
      createdAt:'2026-05-16', dueDate:'2026-05-23',
      status:'partially_paid', contractIds:['c-1001','c-1003'], remark:null,
    },
    {
      id:'oa-204', number:'035511ОА/09', agentId:'agent-2', period:'01.06.2026 – 15.06.2026',
      createdAt:'2026-06-16', dueDate:'2026-06-23',
      status:'signed', contractIds:['c-1006'], remark:null,
    },
  ],

  acts: [
    { id:'avr-301', number:'АВР-2026/0088', agentId:'agent-1', period:'Май 2026', createdAt:'2026-06-02', dueDate:'2026-06-09', status:'to_sign_pep', amount:14475 },
    { id:'avr-302', number:'АВР-2026/0071', agentId:'agent-1', period:'Апрель 2026', createdAt:'2026-05-03', dueDate:'2026-05-10', status:'signed', amount:11640 },
    { id:'avr-303', number:'АВР-2026/0090', agentId:'agent-3', period:'Май 2026', createdAt:'2026-06-02', dueDate:'2026-06-09', status:'to_sign_pep', amount:6640 },
  ],

  // ПДЗ по отчётам — 3-4 живых примера (без технических отчётов с 99999)
  pdzReports: [
    { id:'pdz-r1', number:'035108ОА/12', agentId:'agent-1', createdAt:'2026-05-16', dueDate:'2026-05-23', overdueDays:14, amount:96500 },
    { id:'pdz-r2', number:'035108ОА/10', agentId:'agent-1', createdAt:'2026-04-18', dueDate:'2026-04-25', overdueDays:22, amount:23400 },
    { id:'pdz-r3', number:'035511ОА/06', agentId:'agent-2', createdAt:'2026-05-20', dueDate:'2026-05-27', overdueDays:9, amount:9100 },
    { id:'pdz-r4', number:'035087ОА/04', agentId:'agent-3', createdAt:'2026-05-10', dueDate:'2026-05-17', overdueDays:18, amount:31200 },
  ],

  payments: [
    { id:'pay-1', agentId:'agent-1', date:'2026-06-05', reportId:'oa-203', amount:40000, type:'receipt_a7', receiptNo:'A7-000512', status:'done' },
  ],

  kbmRates: { 1:2.45, 2:2.3, 3:1.55, 4:1.4, 5:1.0, 6:0.95, 7:0.9, 8:0.85, 9:0.8, 10:0.75 },
};
