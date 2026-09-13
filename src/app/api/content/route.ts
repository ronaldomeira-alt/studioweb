import { NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/content";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (error) {
    console.error("Error fetching site content:", error);
    return NextResponse.json(
      { error: "Falha ao recuperar conteúdo do site." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Acesso não autorizado. Faça login para alterar as configurações." },
        { status: 401 }
      );
    }

    const newContent = await request.json();
    if (!newContent || typeof newContent !== "object") {
      return NextResponse.json(
        { error: "Dados inválidos fornecidos." },
        { status: 400 }
      );
    }

    const result = await saveSiteContent(newContent);
    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Configurações salvas e aplicadas com sucesso!",
    });
  } catch (error) {
    console.error("Error saving site content:", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar configurações." },
      { status: 500 }
    );
  }
}
