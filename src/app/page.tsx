"use client"

import { useState } from "react"
import { MessageSquare, FileText, Search, User, Menu, Home, Bell, Settings, Heart, Users, Shield, Globe, Circle, BookOpen, TrendingUp, Share, ThumbsUp, Crown, X, Check, Phone, Mail, Lock, Smartphone, Eye, EyeOff, CreditCard, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DialogaBrasil() {
  const [activeSection, setActiveSection] = useState("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showNotificationSettings, setShowNotificationSettings] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [authStep, setAuthStep] = useState("login") // login, register, verify2fa
  const [paymentStep, setPaymentStep] = useState("method") // method, kirvano, processing, success
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [trialDaysLeft, setTrialDaysLeft] = useState(7)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [notifications, setNotifications] = useState({
    email: true,
    whatsapp: false,
    realTime: true,
    debates: true,
    news: true
  })

  // Form states
  const [loginForm, setLoginForm] = useState({ email: "", password: "" })
  const [registerForm, setRegisterForm] = useState({ 
    email: "", 
    phone: "", 
    password: "", 
    confirmPassword: "" 
  })
  const [verificationCode, setVerificationCode] = useState("")
  const [kirvanoForm, setKirvanoForm] = useState({
    email: "",
    phone: "",
    amount: "9.90"
  })

  const menuItems = [
    { id: "home", label: "Início", icon: Home },
    { id: "news", label: "Notícias", icon: Circle },
    { id: "debates", label: "Debates", icon: MessageSquare },
    { id: "facts", label: "Fatos", icon: FileText },
    { id: "ideas", label: "Minha Ideia", icon: Circle },
    { id: "compare", label: "Comparador", icon: Circle }
  ]

  const newsItems = [
    {
      title: "Nova Lei de Transparência em Votação",
      category: "Legislativo",
      time: "2h atrás",
      summary: "Projeto visa aumentar transparência nas decisões do Congresso Nacional",
      reactions: { likes: 234, comments: 45, shares: 12 }
    },
    {
      title: "Debate sobre Reforma Tributária",
      category: "Economia",
      time: "4h atrás", 
      summary: "Especialistas discutem impactos da nova proposta de reforma",
      reactions: { likes: 189, comments: 67, shares: 23 }
    },
    {
      title: "Audiência Pública sobre Meio Ambiente",
      category: "Meio Ambiente",
      time: "6h atrás",
      summary: "Câmara debate políticas ambientais para 2024",
      reactions: { likes: 156, comments: 34, shares: 18 }
    }
  ]

  const debates = [
    {
      topic: "Educação Pública no Brasil",
      leftView: "Maior investimento em infraestrutura escolar",
      rightView: "Foco na gestão e eficiência dos recursos",
      participants: 1247,
      comments: 89
    },
    {
      topic: "Sistema de Saúde Universal",
      leftView: "Expansão do SUS com mais recursos",
      rightView: "Parcerias público-privadas na saúde",
      participants: 892,
      comments: 156
    }
  ]

  const handleSubscribe = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }
    setShowSubscriptionModal(false)
    setShowPaymentModal(true)
    setPaymentStep("method")
  }

  const handlePaymentMethodSelect = (method) => {
    setSelectedPaymentMethod(method)
    if (method === "kirvano") {
      setPaymentStep("kirvano")
    } else {
      // Para outros métodos de pagamento
      setPaymentStep("processing")
      setTimeout(() => {
        setPaymentStep("success")
        setTimeout(() => {
          setIsSubscribed(true)
          setShowPaymentModal(false)
          setTrialDaysLeft(0)
          setPaymentStep("method")
        }, 2000)
      }, 3000)
    }
  }

  const handleKirvanoPayment = () => {
    setPaymentStep("processing")
    // Simular processamento do pagamento via Kirvano
    setTimeout(() => {
      setPaymentStep("success")
      setTimeout(() => {
        setIsSubscribed(true)
        setShowPaymentModal(false)
        setTrialDaysLeft(0)
        setPaymentStep("method")
        alert("✅ Pagamento processado com sucesso via Kirvano! Bem-vindo ao Dialoga Brasil Premium!")
      }, 2000)
    }, 3000)
  }

  const handleLogin = () => {
    // Simular login
    setIsLoggedIn(true)
    setUserEmail(loginForm.email)
    setAuthStep("verify2fa")
  }

  const handleRegister = () => {
    // Simular registro
    setUserEmail(registerForm.email)
    setAuthStep("verify2fa")
  }

  const handleVerify2FA = () => {
    // Simular verificação 2FA
    setIsLoggedIn(true)
    setShowAuthModal(false)
    setAuthStep("login")
    // Simular notificação
    setTimeout(() => {
      alert("✅ Bem-vindo ao Dialoga Brasil! Notificação enviada via WhatsApp e e-mail.")
    }, 1000)
  }

  const PaymentModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative">
        <button 
          onClick={() => {
            setShowPaymentModal(false)
            setPaymentStep("method")
          }}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
        
        {paymentStep === "method" && (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Escolha seu método de pagamento
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Assinatura Premium - R$ 9,90/mês
              </p>
            </div>

            <div className="space-y-3">
              {/* Kirvano Payment Option */}
              <button
                onClick={() => handlePaymentMethodSelect("kirvano")}
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-purple-600">
                      Kirvano
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Pagamento rápido e seguro via Kirvano
                    </div>
                  </div>
                  <div className="ml-auto">
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                      Recomendado
                    </Badge>
                  </div>
                </div>
              </button>

              {/* Credit Card Option */}
              <button
                onClick={() => handlePaymentMethodSelect("card")}
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600">
                      Cartão de Crédito
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Visa, Mastercard, Elo
                    </div>
                  </div>
                </div>
              </button>

              {/* PIX Option */}
              <button
                onClick={() => handlePaymentMethodSelect("pix")}
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-950/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PIX</span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-green-600">
                      PIX
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Pagamento instantâneo
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="mt-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-xs text-gray-600 dark:text-gray-400 text-center">
                🔒 Pagamento 100% seguro e criptografado
              </div>
            </div>
          </>
        )}

        {paymentStep === "kirvano" && (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Pagamento via Kirvano
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Complete seu pagamento de R$ 9,90
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  E-mail Kirvano
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={kirvanoForm.email}
                    onChange={(e) => setKirvanoForm({...kirvanoForm, email: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Telefone (opcional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={kirvanoForm.phone}
                    onChange={(e) => setKirvanoForm({...kirvanoForm, phone: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Assinatura Premium</span>
                  <span className="font-semibold">R$ 9,90</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Taxa Kirvano</span>
                  <span className="text-sm text-green-600">Grátis</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-lg text-purple-600">R$ 9,90</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleKirvanoPayment}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 text-lg font-semibold"
              >
                <Wallet className="w-5 h-5 mr-2" />
                Pagar com Kirvano
              </Button>

              <div className="text-center">
                <button 
                  onClick={() => setPaymentStep("method")}
                  className="text-sm text-purple-600 hover:text-purple-700"
                >
                  ← Voltar aos métodos de pagamento
                </button>
              </div>
            </div>
          </>
        )}

        {paymentStep === "processing" && (
          <>
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Processando pagamento...
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Aguarde enquanto confirmamos seu pagamento
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
              </div>
            </div>
          </>
        )}

        {paymentStep === "success" && (
          <>
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Pagamento confirmado!
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Bem-vindo ao Dialoga Brasil Premium
              </p>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div>✅ Acesso completo liberado</div>
                <div>✅ Notificação enviada por e-mail</div>
                <div>✅ Cobrança recorrente ativada</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative">
        <button 
          onClick={() => setShowAuthModal(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
        
        {authStep === "login" && (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Entrar na sua conta
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Acesse sua conta do Dialoga Brasil
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Sua senha"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button 
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white py-3"
              >
                Entrar
              </Button>

              <div className="text-center">
                <button 
                  onClick={() => setAuthStep("register")}
                  className="text-sm text-emerald-600 hover:text-emerald-700"
                >
                  Não tem conta? Cadastre-se
                </button>
              </div>
            </div>
          </>
        )}

        {authStep === "register" && (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Criar sua conta
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Junte-se ao Dialoga Brasil
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Telefone (WhatsApp)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={registerForm.phone}
                    onChange={(e) => setRegisterForm({...registerForm, phone: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Crie uma senha forte"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirmar Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="password"
                    placeholder="Confirme sua senha"
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <Button 
                onClick={handleRegister}
                className="w-full bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white py-3"
              >
                Criar Conta
              </Button>

              <div className="text-center">
                <button 
                  onClick={() => setAuthStep("login")}
                  className="text-sm text-emerald-600 hover:text-emerald-700"
                >
                  Já tem conta? Faça login
                </button>
              </div>
            </div>
          </>
        )}

        {authStep === "verify2fa" && (
          <>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Verificação em 2 Etapas
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Enviamos um código para {userEmail} e seu WhatsApp
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Código de Verificação
                </label>
                <Input
                  type="text"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="text-center text-2xl tracking-widest"
                  maxLength={6}
                />
              </div>

              <Button 
                onClick={handleVerify2FA}
                className="w-full bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white py-3"
              >
                Verificar Código
              </Button>

              <div className="text-center">
                <button className="text-sm text-emerald-600 hover:text-emerald-700">
                  Reenviar código
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )

  const NotificationSettings = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative">
        <button 
          onClick={() => setShowNotificationSettings(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Configurar Notificações
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Escolha como deseja receber suas notificações
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-emerald-600" />
              <div>
                <div className="font-medium">E-mail</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Receber por e-mail</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
              className="w-4 h-4 text-emerald-600"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-green-600" />
              <div>
                <div className="font-medium">WhatsApp</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Receber no WhatsApp</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifications.whatsapp}
              onChange={(e) => setNotifications({...notifications, whatsapp: e.target.checked})}
              className="w-4 h-4 text-green-600"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-blue-600" />
              <div>
                <div className="font-medium">Tempo Real</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Notificações instantâneas</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifications.realTime}
              onChange={(e) => setNotifications({...notifications, realTime: e.target.checked})}
              className="w-4 h-4 text-blue-600"
            />
          </div>

          <div className="border-t pt-4">
            <h3 className="font-medium mb-3">Tipos de Notificação</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Novos debates</span>
                <input
                  type="checkbox"
                  checked={notifications.debates}
                  onChange={(e) => setNotifications({...notifications, debates: e.target.checked})}
                  className="w-4 h-4 text-emerald-600"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Notícias importantes</span>
                <input
                  type="checkbox"
                  checked={notifications.news}
                  onChange={(e) => setNotifications({...notifications, news: e.target.checked})}
                  className="w-4 h-4 text-emerald-600"
                />
              </div>
            </div>
          </div>

          <Button 
            onClick={() => {
              setShowNotificationSettings(false)
              alert("✅ Configurações salvas! Você receberá notificações conforme suas preferências.")
            }}
            className="w-full bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white py-3"
          >
            Salvar Configurações
          </Button>
        </div>
      </div>
    </div>
  )

  const SubscriptionModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative">
        <button 
          onClick={() => setShowSubscriptionModal(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Dialoga Brasil Premium
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Acesso completo a todas as funcionalidades
          </p>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-yellow-50 dark:from-emerald-950/20 dark:to-yellow-950/20 rounded-xl p-4 mb-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-600 mb-1">7 DIAS GRÁTIS</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Depois apenas R$ 9,90/mês
            </div>
            <div className="text-xs text-gray-500">
              Cancele a qualquer momento
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Acesso ilimitado a notícias verificadas</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Participação em todos os debates</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Comparador político avançado</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Publicação de ideias sem limite</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Notificações personalizadas</span>
          </div>
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-sm">Pagamento via Kirvano disponível</span>
          </div>
        </div>

        <Button 
          onClick={handleSubscribe}
          className="w-full bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white py-3 text-lg font-semibold"
        >
          Começar Teste Grátis
        </Button>
        
        <p className="text-xs text-center text-gray-500 mt-3">
          Ao continuar, você concorda com nossos Termos de Uso
        </p>
      </div>
    </div>
  )

  const TrialBanner = () => (
    <div className="bg-gradient-to-r from-emerald-600 to-yellow-600 text-white p-3 text-center">
      <div className="flex items-center justify-center gap-2">
        <Crown className="w-4 h-4" />
        <span className="text-sm font-medium">
          {trialDaysLeft > 0 
            ? `${trialDaysLeft} dias restantes do seu teste grátis` 
            : "Seu teste grátis expirou"
          }
        </span>
        {trialDaysLeft === 0 && (
          <Button 
            size="sm" 
            variant="secondary"
            onClick={() => setShowSubscriptionModal(true)}
            className="ml-2 bg-white text-emerald-600 hover:bg-gray-100"
          >
            Assinar Agora
          </Button>
        )}
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return (
          <div className="space-y-6">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-emerald-50 to-yellow-50 dark:from-emerald-950/20 dark:to-yellow-950/20 rounded-2xl p-8 text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Dialoga Brasil
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                Elevando a consciência política brasileira através do diálogo democrático
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-gradient-to-r from-emerald-600 to-yellow-600 hover:from-emerald-700 hover:to-yellow-700 text-white px-8 py-3 font-semibold"
                  onClick={() => !isLoggedIn ? setShowAuthModal(true) : setShowSubscriptionModal(true)}
                >
                  <Crown className="w-4 h-4 mr-2" />
                  7 DIAS GRÁTIS - R$ 9,90/mês
                </Button>
                <Button 
                  variant="outline" 
                  className="border-yellow-600 text-yellow-700 hover:bg-yellow-50 px-8 py-3"
                  onClick={() => setActiveSection("debates")}
                >
                  Participar dos Debates
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-emerald-600">2.4k</div>
                  <div className="text-sm text-gray-600">Notícias Hoje</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">156</div>
                  <div className="text-sm text-gray-600">Debates Ativos</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-emerald-600">89k</div>
                  <div className="text-sm text-gray-600">Usuários Ativos</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">1.2M</div>
                  <div className="text-sm text-gray-600">Interações</div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Sections */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Circle className="w-5 h-5 text-emerald-600" />
                    Notícias em Destaque
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {newsItems.slice(0, 2).map((item, index) => (
                      <div key={index} className="border-l-4 border-emerald-500 pl-4">
                        <h4 className="font-semibold text-sm">{item.title}</h4>
                        <p className="text-xs text-gray-600">{item.time} • {item.category}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-yellow-600" />
                    Debates Populares
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {debates.slice(0, 2).map((debate, index) => (
                      <div key={index} className="border-l-4 border-yellow-500 pl-4">
                        <h4 className="font-semibold text-sm">{debate.topic}</h4>
                        <p className="text-xs text-gray-600">{debate.participants} participantes</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case "news":
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Notícias e Atualizações
              </h2>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                  Ao Vivo
                </Badge>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  Verificado
                </Badge>
              </div>
            </div>

            <div className="grid gap-6">
              {newsItems.map((item, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                        {item.category}
                      </Badge>
                      <span className="text-sm text-gray-500">{item.time}</span>
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription className="text-base">{item.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <button className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
                        <Heart className="w-4 h-4" />
                        {item.reactions.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-yellow-600 transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        {item.reactions.comments}
                      </button>
                      <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                        <Share className="w-4 h-4" />
                        {item.reactions.shares}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "debates":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Debates e Opiniões
            </h2>
            
            <div className="grid gap-6">
              {debates.map((debate, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">{debate.topic}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {debate.participants} participantes
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {debate.comments} comentários
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border-l-4 border-blue-500">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                          Perspectiva A
                        </h4>
                        <p className="text-sm text-blue-700 dark:text-blue-400">
                          {debate.leftView}
                        </p>
                      </div>
                      <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border-l-4 border-orange-500">
                        <h4 className="font-semibold text-orange-800 dark:text-orange-300 mb-2">
                          Perspectiva B
                        </h4>
                        <p className="text-sm text-orange-700 dark:text-orange-400">
                          {debate.rightView}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => !isLoggedIn ? setShowAuthModal(true) : (!isSubscribed && trialDaysLeft === 0 ? setShowSubscriptionModal(true) : null)}
                      >
                        {!isLoggedIn ? (
                          "Fazer Login para Participar"
                        ) : (!isSubscribed && trialDaysLeft === 0 ? (
                          <>
                            <Crown className="w-4 h-4 mr-1" />
                            Premium
                          </>
                        ) : (
                          "Participar do Debate"
                        ))}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "facts":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Fatos e Contextos
            </h2>
            
            <Tabs defaultValue="verified" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="verified">Verificados</TabsTrigger>
                <TabsTrigger value="context">Contexto</TabsTrigger>
                <TabsTrigger value="education">Educativo</TabsTrigger>
              </TabsList>
              
              <TabsContent value="verified" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      <Badge className="bg-green-100 text-green-800">Verificado</Badge>
                    </div>
                    <CardTitle>Orçamento da Educação 2024</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      O orçamento destinado à educação em 2024 representa 18% do PIB nacional, 
                      conforme dados oficiais do Ministério da Educação.
                    </p>
                    <div className="text-sm text-gray-500">
                      Fonte: Portal da Transparência • Verificado por: Aos Fatos
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="context" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Como Funciona o Sistema Eleitoral Brasileiro</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">
                      O Brasil adota um sistema eleitoral misto, com eleições proporcionais 
                      para o Legislativo e majoritárias para o Executivo...
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="education" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                      <CardTitle>Constituição Brasileira - Artigo 5º</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">
                      "Todos são iguais perante a lei, sem distinção de qualquer natureza..."
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )

      case "ideas":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Minha Ideia
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle>Compartilhe sua opinião</CardTitle>
                <CardDescription>
                  Contribua para o debate democrático com suas ideias e propostas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Título da sua ideia..." />
                <textarea 
                  className="w-full p-3 border rounded-lg resize-none h-32"
                  placeholder="Descreva sua ideia ou proposta..."
                />
                <div className="flex gap-2">
                  <Button 
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => !isLoggedIn ? setShowAuthModal(true) : (!isSubscribed && trialDaysLeft === 0 ? setShowSubscriptionModal(true) : null)}
                  >
                    {!isLoggedIn ? (
                      "Fazer Login para Publicar"
                    ) : (!isSubscribed && trialDaysLeft === 0 ? (
                      <>
                        <Crown className="w-4 h-4 mr-1" />
                        Premium
                      </>
                    ) : (
                      "Publicar Ideia"
                    ))}
                  </Button>
                  <Button variant="outline">
                    Salvar Rascunho
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Ideias da Comunidade</h3>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Programa de Educação Digital</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    Por: Maria Silva • 2 dias atrás
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Proposta para implementar educação digital obrigatória em todas as escolas públicas...
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <button className="flex items-center gap-1 text-emerald-600">
                      <ThumbsUp className="w-4 h-4" />
                      234 apoios
                    </button>
                    <button className="flex items-center gap-1 text-gray-600">
                      <MessageSquare className="w-4 h-4" />
                      45 comentários
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case "compare":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Comparador Político
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle>Reforma do Sistema de Saúde</CardTitle>
                <CardDescription>
                  Compare diferentes abordagens para a reforma do sistema de saúde brasileiro
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg text-blue-700 dark:text-blue-300">
                      Abordagem Progressista
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <h4 className="font-medium">Financiamento</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Aumento significativo do investimento público em saúde
                        </p>
                      </div>
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <h4 className="font-medium">Gestão</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Fortalecimento do SUS com gestão 100% pública
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg text-orange-700 dark:text-orange-300">
                      Abordagem Liberal
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                        <h4 className="font-medium">Financiamento</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Parcerias público-privadas para otimizar recursos
                        </p>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                        <h4 className="font-medium">Gestão</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Gestão mista com participação do setor privado
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold mb-2">Pontos em Comum</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Necessidade de melhorar a qualidade do atendimento</li>
                    <li>• Redução das filas de espera</li>
                    <li>• Investimento em tecnologia médica</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Trial Banner */}
      {!isSubscribed && <TrialBanner />}
      
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Dialoga Brasil
              </h1>
              {isSubscribed && (
                <Badge className="bg-gradient-to-r from-emerald-500 to-yellow-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
            </div>
            
            <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar temas, políticos, leis..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowNotificationSettings(true)}
              >
                <Bell className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => !isLoggedIn ? setShowAuthModal(true) : null}
              >
                <User className="w-4 h-4" />
                {isLoggedIn && <span className="ml-1 text-xs">Logado</span>}
              </Button>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:w-64">
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeSection === item.id
                        ? "bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Modals */}
      {showAuthModal && <AuthModal />}
      {showSubscriptionModal && <SubscriptionModal />}
      {showPaymentModal && <PaymentModal />}
      {showNotificationSettings && <NotificationSettings />}
    </div>
  )
}